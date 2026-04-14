import { Link } from '@/i18n/navigation'
import VisitorCounter from '@/components/VisitorCounter'
import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Cyber Frontline Privacy Policy.',
}

const sections = [
  { title: '1. Introduction', content: 'Cyber Frontline ("we," "our," or "us") operates the website at cyber-frontline.vercel.app. This Privacy Policy explains how we collect, use, and safeguard your information.' },
  { title: '2. Information We Collect', content: 'We automatically collect browser type, OS, referring URLs, and pages visited via server logs and analytics. No registration is required and we do not collect personally identifiable information.' },
  { title: '3. Cookies and Tracking', content: 'We use Essential, Analytics (Google Analytics — anonymized), Advertising (Google AdSense), and Preference cookies. Control settings through your browser.' },
  { title: '4. Google AdSense', content: 'We use Google AdSense for advertising. Opt out at https://www.google.com/settings/ads.' },
  { title: '5. Google Analytics', content: 'Anonymized, aggregated traffic data only. Not combined with personal information.' },
  { title: '6. Third-Party Links', content: 'We link to security research sources. We are not responsible for their privacy practices.' },
  { title: '7. Data Security', content: 'We implement reasonable security measures. Analytics data retained up to 26 months.' },
  { title: "8. Children's Privacy", content: 'Our service is not directed to individuals under 13.' },
  { title: '9. Policy Updates', content: 'Changes will be posted on this page.' },
  { title: '10. Contact', content: 'Questions? Contact us at contact@cyber-frontline.vercel.app' },
]

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()

  const navLinks = [
    { href: '/' as const, label: t('nav.home') },
    { href: '/heatmap' as const, label: t('nav.heatmap') },
    { href: '/about' as const, label: t('nav.about') },
  ]

  return (
    <div className="min-h-screen bg-zinc-900 flex flex-col">
      <header className="bg-zinc-950 text-white sticky top-0 z-50 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <Link href="/" className="text-lg font-bold tracking-tight font-mono text-white">CYBER FRONTLINE</Link>
              <span className="text-xs text-zinc-500 border border-zinc-700 rounded-full px-2 py-0.5 hidden sm:block">LIVE</span>
            </div>
            <nav className="flex items-center gap-1">
              {navLinks.map(link => (
                <Link key={link.href} href={link.href} className="text-zinc-400 hover:text-white hover:bg-zinc-800/50 px-3 py-2 rounded-lg text-sm transition-colors">{link.label}</Link>
              ))}
            </nav>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-12 flex-1">
        <nav className="text-sm text-zinc-500 mb-8 font-mono">
          <Link href="/" className="hover:text-zinc-300">{t('nav.home')}</Link>
          <span className="mx-2">/</span>
          <span>Privacy Policy</span>
        </nav>
        <h1 className="text-3xl font-black text-white mb-3 font-mono">PRIVACY POLICY</h1>
        <p className="text-zinc-500 mb-10">Last updated: April 2025</p>
        <div className="space-y-4">
          {sections.map(({ title, content }) => (
            <section key={title} className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6">
              <h2 className="text-lg font-bold text-white mb-3">{title}</h2>
              <p className="text-zinc-400 leading-relaxed text-sm">{content}</p>
            </section>
          ))}
        </div>
      </main>
      <footer className="bg-zinc-950 text-zinc-500 mt-auto border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm border-t border-zinc-700 pt-6 mb-4 mt-4">
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/faq" className="hover:text-white transition-colors">How to Use &amp; FAQ</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-white font-bold font-mono">CYBER FRONTLINE</div>
              <div className="text-xs text-zinc-600 mt-1">For informational purposes only.</div>
            </div>
            <VisitorCounter />
          </div>
        </div>
      </footer>
    </div>
  )
}
