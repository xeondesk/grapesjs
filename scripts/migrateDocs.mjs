#!/usr/bin/env node
/**
 * Migration script to convert VuePress docs to Next.js docs
 * This script:
 * 1. Copies markdown files from docs/ to apps/docs-next/src/app/docs/
 * 2. Removes VuePress-specific frontmatter
 * 3. Converts VuePress-specific syntax to standard Markdown
 * 4. Updates links and paths
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { promises as fsPromises } from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'docs');
const docsNextDir = path.join(rootDir, 'apps/docs-next/src/app/docs');

// Ensure output directory exists
async function ensureDir(dirPath) {
  try {
    await fsPromises.mkdir(dirPath, { recursive: true });
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
}

await ensureDir(docsNextDir);

/**
 * Convert VuePress markdown to Next.js markdown
 */
function convertMarkdown(content) {
  let converted = content;

  // Remove VuePress-specific frontmatter properties we don't need
  converted = converted.replace(/pageClass: .*\n/g, '');
  converted = converted.replace(/meta:\n\s*- name: .*\n\s*content: .*\n/g, '');

  // Convert VuePress container syntax to HTML comments
  // ::: tip ... ::: -> <!-- tip -->..<!-- /tip -->
  converted = converted.replace(/::: tip\n([\s\S]*?)\n:::/g, (match, content) => {
    return `<!-- tip -->\n${content.trim()}\n<!-- /tip -->`;
  });

  // Convert VuePress image import syntax to standard markdown
  // <<< @/.vuepress/components/demos/Demo.html -> standard link
  converted = converted.replace(/<<< @\/\.vuepress\/components\/demos\/(.*)/g, (match, file) => {
    return `<!-- Demo: ${file} -->`;
  });

  // Convert Demo component usage
  converted = converted.replace(/<Demo>\s*<(.+?)\/>\s*<\/Demo>/g, (match, component) => {
    return `<!-- Interactive Demo: ${component} -->`;
  });

  // Convert internal links
  // [text](api/some-page.html) -> [text](/docs/api/some-page)
  converted = converted.replace(/\[([^\]]+)\]\(([^)]+\.html)\)/g, (match, text, href) => {
    const newHref = `/docs/${href.replace(/\.html$/, '')}`;
    return `[${text}](${newHref})`;
  });

  // Convert module links
  // [text](modules/Something.html) -> [text](/docs/modules/something)
  converted = converted.replace(/\[([^\]]+)\]\(modules\/([^)]+)\.html\)/g, (match, text, file) => {
    return `[${text}](/docs/modules/${file.toLowerCase()})`;
  });

  // Convert relative links
  // [text](..) -> [text](/docs)
  converted = converted.replace(/\[([^\]]+)\]\(\.\/([^)]*)\)/g, (match, text, href) => {
    return `[${text}](/docs/${href})`;
  });

  // Remove hash-based navigation that references sections
  // [text](#section) stays the same for now

  return converted;
}

/**
 * Process a single markdown file
 */
async function processFile(srcPath, relPath) {
  try {
    let content = await fsPromises.readFile(srcPath, 'utf-8');
    
    // Parse and update frontmatter
    const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---\n/);
    let frontmatter = {};
    let bodyContent = content;

    if (frontmatterMatch) {
      const frontmatterStr = frontmatterMatch[1];
      // Simple frontmatter parsing
      frontmatterStr.split('\n').forEach((line) => {
        const [key, ...valueParts] = line.split(':');
        if (key && valueParts.length) {
          const value = valueParts.join(':').trim().replace(/^['"]|['"]$/g, '');
          frontmatter[key.trim()] = value;
        }
      });
      bodyContent = content.substring(frontmatterMatch[0].length);
    }

    // Use title from frontmatter if available
    const title = frontmatter.title || '';

    // Convert markdown
    let convertedContent = convertMarkdown(bodyContent);

    // Create new markdown with simplified frontmatter if needed
    if (title && !convertedContent.includes(`# ${title}`)) {
      convertedContent = convertedContent.replace(/^#+\s+/, '# ');
    }

    // Determine output path
    let outPath = path.join(docsNextDir, relPath);
    
    // Handle index files
    if (path.basename(srcPath) === 'README.md' && relPath !== 'README.md') {
      outPath = path.join(docsNextDir, path.dirname(relPath), 'page.md');
    } else {
      outPath = path.join(docsNextDir, relPath);
    }

    // Ensure directory exists
    await ensureDir(path.dirname(outPath));

    // Write converted file
    await fsPromises.writeFile(outPath, convertedContent);
    console.log(`✓ Migrated: ${relPath} -> ${path.relative(rootDir, outPath)}`);

  } catch (err) {
    console.error(`✗ Error processing ${relPath}:`, err.message);
  }
}

/**
 * Recursively process all markdown files
 */
async function migrateDirectory(srcDir, baseDir = '') {
  try {
    const files = await fsPromises.readdir(srcDir);

    for (const file of files) {
      const srcPath = path.join(srcDir, file);
      const stat = await fsPromises.stat(srcPath);

      // Skip certain directories
      if (stat.isDirectory()) {
        if (['.vuepress', 'node_modules', '.git'].includes(file)) {
          continue;
        }
        await migrateDirectory(srcPath, path.join(baseDir, file));
      } else if (file.endsWith('.md') || file.endsWith('.mdx')) {
        const relPath = path.join(baseDir, file);
        await processFile(srcPath, relPath);
      }
    }
  } catch (err) {
    console.error(`Error reading directory ${srcDir}:`, err.message);
  }
}

/**
 * Check if path exists
 */
async function pathExists(dirPath) {
  try {
    await fsPromises.access(dirPath, fs.constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

/**
 * Create index files for sections
 */
async function createIndexFiles() {
  const sections = ['api', 'modules', 'guides'];

  for (const section of sections) {
    const sectionDir = path.join(docsNextDir, section);
    if (await pathExists(sectionDir)) {
      const indexPath = path.join(sectionDir, 'page.tsx');
      const indexContent = `import Link from 'next/link'

export default function ${section.charAt(0).toUpperCase() + section.slice(1)}Index() {
  return (
    <article className="prose prose-invert max-w-none">
      <h1>${section.charAt(0).toUpperCase() + section.slice(1)}</h1>
      <p>Documentation section for ${section}.</p>
    </article>
  )
}`;
      
      if (!await pathExists(indexPath)) {
        await fsPromises.writeFile(indexPath, indexContent);
        console.log(`✓ Created index: ${path.relative(rootDir, indexPath)}`);
      }
    }
  }
}

/**
 * Main migration function
 */
async function migrate() {
  console.log('Starting documentation migration...\n');
  console.log(`Source: ${docsDir}`);
  console.log(`Destination: ${docsNextDir}\n`);

  try {
    // Migrate all markdown files
    await migrateDirectory(docsDir);

    // Create index files for sections
    await createIndexFiles();

    console.log('\n✅ Migration complete!');
    console.log(`\nNext steps:`);
    console.log(`1. Review migrated files in ${docsNextDir}`);
    console.log(`2. Install dependencies: pnpm install`);
    console.log(`3. Start dev server: pnpm dev:docs-next`);
    console.log(`4. Check for any broken links or missing content`);

  } catch (err) {
    console.error('❌ Migration failed:', err.message);
    process.exit(1);
  }
}

// Run migration
migrate();
