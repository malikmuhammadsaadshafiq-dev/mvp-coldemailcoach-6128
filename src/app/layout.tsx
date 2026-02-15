import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ColdEmailCoach',
  description: 'AI-powered cold email optimization platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  )
}