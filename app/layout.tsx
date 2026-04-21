import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Cyber Frontline | Real-Time Intelligence',
    template: '%s | Cyber Frontline'
  },
  description: 'Tracking state-sponsored cyber attacks, digital warfare operations, and cyber incident intelligence',
  keywords: 'cyber warfare, state-sponsored attacks, cyber incidents, digital warfare, APT groups',
  openGraph: {
    type: 'website',
    siteName: 'Cyber Frontline',
    title: 'Cyber Frontline | Real-Time Intelligence',
    description: 'Tracking state-sponsored cyber attacks, digital warfare operations, and cyber incident intelligence',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cyber Frontline',
    description: 'Tracking state-sponsored cyber attacks, digital warfare operations, and cyber incident intelligence',
  },
  verification: {
    google: 'WddgcbVJsL2BGHNAje5m6DK56IcR0Mw5UOqozI2Xtrc',
  },
  other: {
    'google-adsense-account': 'ca-pub-7098271335538021',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Cyber Frontline',
              url: 'https://cyber-frontline.vercel.app',
              description: 'Tracking state-sponsored cyber attacks, digital warfare operations, and cyber incident intelligence',
              publisher: {
                '@type': 'Organization',
                name: 'Cyber Frontline',
                url: 'https://cyber-frontline.vercel.app',
              },
            })
          }}
        />
      </head>
      <body>
        {children}
      <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7098271335538021"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
