import type { Metadata, Viewport } from 'next'
import '../src/index.css'
import './apply.css'

export const metadata: Metadata = {
  title: "THEOFF9 — Founder's Office Intern",
  description: 'Apply for a 3-month Founders Office internship at THEOFF9.',
  openGraph: {
    title: "THEOFF9 — Founder's Office Intern",
    description: 'A 3-month mini-founder internship spanning hiring, GTM, content, and launch ops.',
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
