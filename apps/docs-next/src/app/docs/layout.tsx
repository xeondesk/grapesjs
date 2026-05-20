import Link from 'next/link'

const sidebarItems = [
  {
    title: 'Getting Started',
    items: [
      { label: 'Introduction', href: '/docs' },
      { label: 'Installation', href: '/docs/installation' },
      { label: 'Quick Start', href: '/docs/quick-start' },
    ],
  },
  {
    title: 'Guide',
    items: [
      { label: 'Basic Usage', href: '/docs/guide/basic-usage' },
      { label: 'Components', href: '/docs/guide/components' },
      { label: 'Blocks', href: '/docs/guide/blocks' },
      { label: 'Layers', href: '/docs/guide/layers' },
      { label: 'CSS Composer', href: '/docs/guide/css-composer' },
      { label: 'Asset Manager', href: '/docs/guide/asset-manager' },
      { label: 'Plugins', href: '/docs/guide/plugins' },
    ],
  },
  {
    title: 'API Reference',
    items: [
      { label: 'Overview', href: '/docs/api' },
      { label: 'Editor', href: '/docs/api/editor' },
      { label: 'Components', href: '/docs/api/components' },
      { label: 'Block Manager', href: '/docs/api/block-manager' },
      { label: 'Asset Manager', href: '/docs/api/asset-manager' },
      { label: 'Canvas', href: '/docs/api/canvas' },
      { label: 'CSS Composer', href: '/docs/api/css-composer' },
    ],
  },
]

export const metadata = {
  title: 'Documentation - GrapesJS',
  description: 'GrapesJS documentation and API reference',
}

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden lg:block w-64 bg-card border-r border-muted sticky top-0 h-screen overflow-y-auto">
        <div className="p-6">
          <Link href="/" className="text-xl font-bold text-primary hover:opacity-80 transition">
            GrapesJS
          </Link>
        </div>
        
        <nav className="px-4">
          {sidebarItems.map((section) => (
            <div key={section.title} className="mb-8">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {children}
        </div>
      </main>
    </div>
  )
}
