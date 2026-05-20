import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-card">
      {/* Navigation */}
      <nav className="bg-background border-b border-muted sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-bold text-primary">GrapesJS</span>
            <div className="hidden md:flex gap-6">
              <Link href="/docs" className="text-foreground hover:text-primary transition">
                Documentation
              </Link>
              <a href="https://github.com/xeondesk/grapesjs" className="text-foreground hover:text-primary transition">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
          Free and Open Source
          <br />
          <span className="text-primary">Web Builder Framework</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          GrapesJS is a powerful, open-source web builder framework that can be embedded into any website. Create stunning web content with an intuitive visual editor.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/docs"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
          >
            Get Started
          </Link>
          <a
            href="https://github.com/xeondesk/grapesjs"
            className="inline-block px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition"
          >
            View on GitHub
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-card border-y border-muted py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-foreground mb-16">
            Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-xl font-bold text-foreground mb-4">Visual Editor</h3>
              <p className="text-muted-foreground">
                Intuitive drag-and-drop interface for building web pages without coding knowledge.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-xl font-bold text-foreground mb-4">Flexible Framework</h3>
              <p className="text-muted-foreground">
                Embed GrapesJS into your application and customize it to match your needs perfectly.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-xl font-bold text-foreground mb-4">Extensible</h3>
              <p className="text-muted-foreground">
                Create plugins to extend functionality and add custom components to your builder.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-xl font-bold text-foreground mb-4">Code Export</h3>
              <p className="text-muted-foreground">
                Export clean, semantic HTML and CSS code from your designs directly.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-xl font-bold text-foreground mb-4">Responsive Design</h3>
              <p className="text-muted-foreground">
                Build responsive layouts that work perfectly on all devices and screen sizes.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-xl font-bold text-foreground mb-4">Open Source</h3>
              <p className="text-muted-foreground">
                Community-driven development with full transparency and open collaboration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">
          Ready to build?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Explore the documentation to learn how to integrate GrapesJS into your project.
        </p>
        <Link
          href="/docs"
          className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
        >
          View Documentation
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-secondary border-t border-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} GrapesJS. All rights reserved.</p>
          <p className="mt-4">
            <a href="https://github.com/xeondesk/grapesjs" className="text-primary hover:underline">
              GitHub
            </a>
            {' | '}
            <a href="https://grapesjs.com" className="text-primary hover:underline">
              Website
            </a>
          </p>
        </div>
      </footer>
    </main>
  )
}
