import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GrapesJS - Free and Open Source Web Builder Framework',
  description: 'GrapesJS is a free and open-source web builder framework that can be embedded into any website.',
  keywords: ['web builder', 'wysiwyg', 'page builder', 'website builder', 'grapesjs'],
  authors: [{ name: 'GrapesJS Contributors' }],
  openGraph: {
    title: 'GrapesJS - Free Web Builder Framework',
    description: 'Create and manage web content with GrapesJS web builder framework.',
    url: 'https://grapesjs.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GrapesJS - Free Web Builder Framework',
    description: 'Create and manage web content with GrapesJS web builder framework.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0d0d' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://grapesjs.com" />
      </head>
      <body className="text-foreground">
        {children}
      </body>
    </html>
  )
}
