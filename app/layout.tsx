import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const description =
  'AI & Backend Engineer (IIT Patna). Builds REST APIs, microservices and LLM-based applications with Python, FastAPI and Node.js. Open to AI & Backend Engineer roles.'

export const metadata: Metadata = {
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
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#09090b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
