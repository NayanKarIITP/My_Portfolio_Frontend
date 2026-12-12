import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Newsreader } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
  adjustFontFallback: false,
})

const description =
  'Nayan Kar, AI & Backend Engineer from IIT Patna. Builds REST APIs, microservices and LLM-based applications with Python, FastAPI and Node.js.'

export const metadata: Metadata = {
  metadataBase: new URL('https://nayankar.vercel.app'),
  title: 'Nayan Kar · AI & Backend Engineer',
  description,
  generator: 'Nayan Kar',
  keywords: ['Nayan Kar', 'AI Engineer', 'Backend Engineer', 'FastAPI', 'RAG', 'LLM', 'IIT Patna', 'Portfolio'],
  icons: {
    icon: './favicon.ico',
  },
  openGraph: {
    title: 'Nayan Kar · AI & Backend Engineer',
    description,
    url: 'https://nayankar.vercel.app',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#05070d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`pixel-texture font-sans ${GeistSans.variable} ${GeistMono.variable} ${newsreader.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
