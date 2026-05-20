import Link from 'next/link'

export default function DocsHome() {
  return (
    <article className="prose prose-invert max-w-none">
      <h1>Welcome to GrapesJS Documentation</h1>
      
      <p>
        GrapesJS is a free and open-source web builder framework that can be embedded into any website. 
        It allows you to create stunning web content without writing code.
      </p>

      <h2>Getting Started</h2>
      
      <p>
        New to GrapesJS? Start with our <Link href="/docs/installation">installation guide</Link> to get up and running in minutes.
      </p>

      <div className="grid md:grid-cols-2 gap-6 not-prose my-8">
        <div className="bg-card p-6 rounded-lg border border-muted">
          <h3 className="text-lg font-bold text-foreground mb-2">
            <Link href="/docs/quick-start" className="text-primary hover:underline">
              Quick Start
            </Link>
          </h3>
          <p className="text-muted-foreground text-sm">
            Learn the basics and create your first page in under 5 minutes.
          </p>
        </div>

        <div className="bg-card p-6 rounded-lg border border-muted">
          <h3 className="text-lg font-bold text-foreground mb-2">
            <Link href="/docs/guide/basic-usage" className="text-primary hover:underline">
              Basic Usage
            </Link>
          </h3>
          <p className="text-muted-foreground text-sm">
            Understand core concepts and how to use the visual editor effectively.
          </p>
        </div>

        <div className="bg-card p-6 rounded-lg border border-muted">
          <h3 className="text-lg font-bold text-foreground mb-2">
            <Link href="/docs/api" className="text-primary hover:underline">
              API Reference
            </Link>
          </h3>
          <p className="text-muted-foreground text-sm">
            Comprehensive API documentation for all GrapesJS components and modules.
          </p>
        </div>

        <div className="bg-card p-6 rounded-lg border border-muted">
          <h3 className="text-lg font-bold text-foreground mb-2">
            <Link href="/docs/guide/plugins" className="text-primary hover:underline">
              Plugins
            </Link>
          </h3>
          <p className="text-muted-foreground text-sm">
            Learn how to create and use plugins to extend GrapesJS functionality.
          </p>
        </div>
      </div>

      <h2>Key Features</h2>

      <ul>
        <li><strong>Visual Editor</strong> - Intuitive drag-and-drop interface</li>
        <li><strong>Flexible</strong> - Embed into any website or application</li>
        <li><strong>Extensible</strong> - Create custom plugins and components</li>
        <li><strong>Code Export</strong> - Export clean HTML and CSS</li>
        <li><strong>Responsive</strong> - Built-in support for responsive design</li>
        <li><strong>Open Source</strong> - MIT licensed, community-driven</li>
      </ul>

      <h2>Need Help?</h2>

      <p>
        If you have questions or need assistance, please visit our{' '}
        <a href="https://github.com/xeondesk/grapesjs" className="text-primary hover:underline">
          GitHub repository
        </a>
        {' '}or open an issue on our{' '}
        <a href="https://github.com/xeondesk/grapesjs/issues" className="text-primary hover:underline">
          issue tracker
        </a>.
      </p>
    </article>
  )
}
