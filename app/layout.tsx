import type { Metadata, Viewport } from 'next'
import '../src/index.css'
import './apply.css'

export const metadata: Metadata = {
  title: 'THEOFF9 Careers',
  description: 'Explore open remote roles at THEOFF9, building products in stealth.',
  openGraph: {
    title: 'THEOFF9 Careers',
    description: 'Explore open remote roles at THEOFF9, building products in stealth.',
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
