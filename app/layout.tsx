import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SkyBookFare is offline',
  description: 'SkyBookFare has been taken down and is no longer available.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  )
}
