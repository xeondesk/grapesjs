# GrapesJS Documentation - Next.js 15

This is the Next.js 15 version of the GrapesJS documentation site, optimized for Vercel deployment.

## Features

- **Modern Framework**: Built with Next.js 15 and React 19
- **Static Export**: Optimized for static site generation and Vercel deployment
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Fast Performance**: Optimized for speed and SEO
- **Type Safe**: Full TypeScript support

## Getting Started

### Prerequisites

- Node.js >= 20
- pnpm >= 9

### Installation

From the monorepo root:

```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm dev:docs-next
```

The site will be available at [http://localhost:3000](http://localhost:3000).

### Building

Build for production:

```bash
pnpm build:docs-next
```

The output will be in `apps/docs-next/.next/`.

### Static Export

To build as a static site (no Node.js runtime):

```bash
NEXT_PUBLIC_STATIC_EXPORT=true pnpm build:docs-next
```

The static output will be in `apps/docs-next/out/`.

## Project Structure

```
.
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   ├── globals.css      # Global styles
│   │   └── docs/            # Documentation routes
│   ├── components/          # Reusable components
│   └── lib/                 # Utility functions
├── public/                  # Static assets
├── next.config.ts           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## Configuration

### Environment Variables

- `NEXT_PUBLIC_STATIC_EXPORT`: Set to `true` for static export (default: `false` for dynamic content)

### Next.js Configuration

See `next.config.ts` for:
- Redirects from old VuePress paths
- Security headers
- Image optimization settings
- Webpack configuration

## Deployment

### Vercel Deployment

The site is configured for automatic deployment via Vercel:

1. **Git Integration**: Push to `dev` branch triggers automatic deployment
2. **Build Command**: `pnpm build:docs-next`
3. **Output Directory**: `apps/docs-next/.next/`
4. **Node Version**: 20 (see `.nvmrc`)

### Environment Variables (Vercel)

Set these in your Vercel project settings:
- `NEXT_PUBLIC_STATIC_EXPORT`: `false` (for dynamic rendering)

## Development Workflow

1. Create a feature branch from `dev`
2. Make changes in `apps/docs-next/`
3. Test locally with `pnpm dev:docs-next`
4. Commit and push to your branch
5. Create a pull request
6. Vercel will automatically create a preview deployment
7. After review, merge to `dev` to deploy to production

## Documentation Content

Documentation content should be:
- Located in MDX or Markdown files
- Organized in logical directory structure under `src/app/docs/`
- Include proper frontmatter with metadata
- Follow the existing formatting conventions

## Styling

- **Framework**: Tailwind CSS v3
- **Design Tokens**: CSS variables in `src/app/globals.css`
- **Dark Mode**: Automatic via `prefers-color-scheme` media query
- **Responsive**: Mobile-first approach with Tailwind breakpoints

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Code splitting via Next.js automatic chunking
- Image optimization with next/image
- CSS minification and optimization
- Static asset caching
- Vercel edge caching

## Contributing

See the main GrapesJS repository for contributing guidelines.

## License

BSD-3-Clause
