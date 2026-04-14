import { Link } from '@/i18n/navigation'
import VisitorCounter from '@/components/VisitorCounter'
import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Cyber Frontline Terms of Service.',
}

const sections = [
  { title: '1. Acceptance', content: 'By accessing Cyber Frontline at cyber-frontline.vercel.app, you agree to these Terms. If you disagree, discontinue use.' },
  { title: '2. Description', content: 'Cyber Frontline tracks state-sponsored cyber attacks and digital warfare incidents. All content is for informational and educational purposes only.' },
  { title: '3. Disclaimer', content: 'THE SERVICE IS PROVIDED "AS IS." Cyber attribution is inherently uncertain. ALL DATA IS FOR INFORMATIONAL PURPOSES ONLY. Do not rely on this data for security decisions without independent verification.' },
  { title: '4. Limitation of Liability', content: 'TO THE FULLEST EXTENT PERMITTED BY LAW, CYBER FRONTLINE SHALL NOT BE LIABLE FOR ANY DAMAGES. Our total liability shall not exceed $0.' },
  { title: '5. Accuracy', content: 'We strive for accuracy but make no guarantees. Cyber attribution evolves over time as new evidence emerges.' },
  { title: '6. Intellectual Property', content: 'Original content is protected by copyright. Non-commercial citation with attribution is permitted.' },
  { title: '7. Prohibited Uses', content: 'You agree not to: (a) use for illegal activities; (b) systematically harvest data without permission; (c) use to facilitate actual cyber attacks.' },
  { title: '8. Third-Party Content', content: 'We link to external security research and may display advertising. We are not responsible for third-party content.' },
  { title: '9. Governing Law', content: 'These Terms shall be governed by applicable law.' },
  { title: '10. Contact', content: 'For questions, contact us at contact@cyber-frontline.vercel.app.' },
]

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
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
          <span>Terms of Service</span>
        </nav>
        <h1 className="text-3xl font-black text-white mb-3 font-mono">TERMS OF SERVICE</h1>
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
