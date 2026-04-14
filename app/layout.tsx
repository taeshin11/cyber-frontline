import type { Metadata } from "next";
import "./globals.css";
import { FeedbackButton } from '@/components/FeedbackButton'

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
    google: 'add-your-google-site-verification-here',
  },
  other: {
    'google-adsense-account': 'ca-pub-add-your-publisher-id-here',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Cyber Frontline",
              "url": "https://cyber-frontline.vercel.app",
              "description": "Tracking state-sponsored cyber attacks, digital warfare operations, and cyber incident intelligence",
              "publisher": {
                "@type": "Organization",
                "name": "Cyber Frontline",
                "url": "https://cyber-frontline.vercel.app"
              }
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-zinc-900 text-zinc-100">
        {children}
        <FeedbackButton siteName="Cyber Frontline" siteUrl="https://cyber-frontline.vercel.app" />
      </body>
    </html>
  );
}
