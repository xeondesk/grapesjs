# Next.js Documentation Setup & Deployment Instructions

## Quick Start

### 1. Local Development

```bash
# Clone the repository
git clone https://github.com/xeondesk/grapesjs.git
cd grapesjs

# Install dependencies
pnpm install

# Start documentation dev server
pnpm dev:docs-next

# Open browser to http://localhost:3000
```

### 2. Building

```bash
# Build for production
pnpm build:docs-next

# The output will be in apps/docs-next/.next/
```

## Vercel Deployment

### Initial Setup (One-Time)

1. **Connect Repository to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose "xeondesk/grapesjs"

2. **Configure Project Settings**
   - **Framework Preset**: Next.js
   - **Root Directory**: ./apps/docs-next
   - **Build Command**: `pnpm build:docs-next`
   - **Output Directory**: `.next`
   - **Install Command**: `pnpm install --frozen-lockfile`

3. **Set Environment Variables** (if needed)
   ```
   NEXT_PUBLIC_STATIC_EXPORT = false
   ```

4. **Update Project ID**
   - Copy Project ID from Vercel: `prj_tRuIHOqdhGtHY4G9W8s2ALHw9T22`
   - Use in deploy workflow (see below)

### GitHub Actions Setup

1. **Create Vercel API Token**
   - Go to https://vercel.com/account/tokens
   - Create new token: "GrapesJS Docs Deployment"
   - Copy the token

2. **Add to GitHub Secrets**
   - Go to `xeondesk/grapesjs` Settings > Secrets
   - Add secret: `VERCEL_TOKEN` = (your token)
   - Add secret: `VERCEL_ORG_ID` = (from Vercel account)
   - Add secret: `VERCEL_PROJECT_ID` = `prj_tRuIHOqdhGtHY4G9W8s2ALHw9T22`
   - Add secret: `VERCEL_ORG_SLUG` = (your org slug)

3. **Workflow is Ready**
   - File: `.github/workflows/deploy-vercel.yml`
   - Triggers: On push to `dev` branch
   - Auto-deploys to production
   - Creates preview URLs for PRs

### Manual Deployment

If you need to deploy manually without GitHub Actions:

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
cd apps/docs-next
vercel --prod
```

## Project Structure

```
apps/docs-next/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   ├── docs/
│   │   │   ├── layout.tsx      # Docs sidebar layout
│   │   │   ├── page.tsx        # Docs home
│   │   │   ├── api/            # API documentation
│   │   │   ├── guides/         # Guides
│   │   │   ├── modules/        # Modules
│   │   │   └── getting-started.md
│   │   └── 404.tsx
│   ├── components/              # Reusable components
│   └── lib/                      # Utility functions
├── public/                       # Static assets
├── next.config.ts               # Next.js config
├── tailwind.config.ts           # Tailwind config
├── tsconfig.json                # TypeScript config
├── package.json                 # Dependencies
└── README.md
```

## Common Tasks

### Adding a New Documentation Page

1. Create markdown file in `src/app/docs/`
   ```bash
   touch src/app/docs/my-guide.md
   ```

2. Add content:
   ```markdown
   # My Guide Title

   This is the documentation...
   ```

3. File will be automatically available at `/docs/my-guide`

### Updating Navigation Sidebar

Edit `src/app/docs/layout.tsx`:
```tsx
const sidebarItems = [
  {
    title: 'My Section',
    items: [
      { label: 'My Page', href: '/docs/my-guide' },
    ],
  },
]
```

### Styling Customization

Edit `src/app/globals.css`:
```css
:root {
  --primary: #your-color;
  --background: #your-color;
  /* ... */
}
```

## Environment Variables

### For Local Development

Create `.env.local` in `apps/docs-next/`:
```
# Usually not needed for docs
```

### For Vercel

Set in Vercel Project Settings > Environment Variables:
```
NEXT_PUBLIC_STATIC_EXPORT = false
```

## Troubleshooting

### Port Already in Use

```bash
# Use a different port
PORT=3001 pnpm dev:docs-next
```

### Build Failures

```bash
# Clean cache and rebuild
rm -rf apps/docs-next/.next
pnpm build:docs-next
```

### Type Errors

```bash
# Check TypeScript
pnpm ts:check

# Fix build
pnpm build:docs-next
```

### Deployment Stuck

1. Check Vercel logs: https://vercel.com/xeondesk/grapesjs/deployments
2. Verify `vercel.json` configuration
3. Check GitHub Actions logs
4. Ensure secrets are set correctly

## Performance Tips

### Optimize Images

```tsx
import Image from 'next/image'

export default function() {
  return (
    <Image
      src="/image.png"
      alt="Description"
      width={800}
      height={600}
    />
  )
}
```

### Code Splitting

Automatic with Next.js - routes are automatically split into separate bundles.

### Caching

Vercel automatically caches:
- Static assets (images, CSS, JS)
- Build cache (faster rebuilds)
- Deployment artifacts

## Monitoring & Analytics

### Vercel Dashboard

- https://vercel.com/xeondesk/grapesjs/analytics
- View deployment history
- Monitor performance metrics
- Check error rates

### Build Metrics

Monitor in `pnpm build:docs-next` output:
- First Load JS
- Build time
- Page generation time

## Rollback

If deployment breaks:

```bash
# Vercel auto-keeps previous deployments
# Use Vercel dashboard to promote a previous deployment

# Or redeploy specific commit
vercel --prod --force
```

## CI/CD Pipeline

### GitHub Actions Workflow

File: `.github/workflows/deploy-vercel.yml`

**Triggers**:
- Push to `dev` branch
- Pull requests to `dev` branch

**Steps**:
1. Checkout code
2. Verify Node.js environment
3. Deploy to Vercel
4. Add comment to PR with preview URL

### Status Checks

PR checks required before merge:
- ✅ Vercel deployment
- ✅ Build succeeds
- ✅ No type errors

## Security

### Environment Variables

Never commit sensitive data. Use Vercel secrets for:
- API keys
- Database credentials
- Private tokens

### CSP Headers

Configured in `next.config.ts`:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block

## FAQs

**Q: How do I update the docs?**
A: Edit markdown files in `src/app/docs/` and commit to `dev` branch. Vercel auto-deploys.

**Q: Can I preview changes before deploying?**
A: Yes, Vercel creates preview URLs for each PR automatically.

**Q: How often does it deploy?**
A: On every push to `dev` branch, typically within 2-3 minutes.

**Q: Can I rollback a deployment?**
A: Yes, use Vercel dashboard to promote any previous deployment.

**Q: How do I add interactive components?**
A: Use MDX components in Next.js or create React components in `src/components/`.

## Additional Resources

- **Next.js Guide**: https://nextjs.org/learn
- **Vercel Docs**: https://vercel.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Migration Guide**: See `MIGRATION_GUIDE.md`

## Getting Help

1. Check this guide
2. See `MIGRATION_GUIDE.md` for detailed info
3. Review `.github/workflows/deploy-vercel.yml`
4. Check Vercel dashboard for deployment logs
5. Open GitHub issue with details

---

**Last Updated**: May 20, 2026  
**Status**: ✅ Production Ready
