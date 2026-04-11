import type { Metadata, Viewport } from 'next'
import { Syne, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const syne = Syne({ 
  subsets: ["latin"],
  weight: ['700', '800'],
  variable: '--font-syne'
})

const inter = Inter({ 
  subsets: ["latin"],
  weight: ['300', '400', '500'],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'FRAMED. | Video-First Content Agency | KSA & UAE',
  description: 'We create viral organic content. No paid ads. No influencers. 1B+ views generated. TikTok & Instagram content strategy, AI UGC, and AI lead generation for brands in Saudi Arabia and UAE.',
  generator: 'v0.app',
  keywords: ['content agency', 'TikTok marketing', 'Instagram content', 'viral videos', 'KSA', 'UAE', 'organic content', 'AI UGC'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#080808',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-[#080808] text-white">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
