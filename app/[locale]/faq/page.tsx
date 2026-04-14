import { Link } from '@/i18n/navigation'
import VisitorCounter from '@/components/VisitorCounter'
import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'

export const metadata: Metadata = {
  title: 'How to Use & FAQ',
  description: 'Learn how to use Cyber Frontline. Frequently asked questions about cyber warfare tracking.',
}

const faqs = [
  {
    q: 'What is Cyber Frontline and who is it for?',
    a: 'Cyber Frontline tracks state-sponsored cyber attacks linked to active geopolitical conflicts. It is designed for security researchers, journalists, policy analysts, and anyone interested in the cyber dimension of modern conflicts.'
  },
  {
    q: 'How are cyber attacks attributed to specific countries?',
    a: 'Attribution is based on disclosures from government agencies (CISA, NCSC, etc.), cybersecurity firm reports, and academic research. Attribution is inherently uncertain — we note the source of each attribution.'
  },
  {
    q: 'What is the difference between severity levels?',
    a: 'Critical: attacks on critical infrastructure with potential for physical harm. High: major disruption to government/financial systems. Medium: significant but contained incidents. Low: espionage, reconnaissance, or minor disruptions.'
  },
  {
    q: 'How frequently is the data updated?',
    a: 'We add incidents as they are publicly reported and attributed. Breaking cyber operations may take days or weeks to be publicly confirmed.'
  },
  {
    q: 'Is this platform free to use?',
    a: 'Cyber Frontline is entirely free. We sustain the platform through advertising revenue. No registration is required.'
  }
]

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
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
          <span>FAQ</span>
        </nav>
        <h1 className="text-3xl font-black text-white mb-4 font-mono">HOW TO USE CYBER FRONTLINE</h1>
        <p className="text-zinc-400 mb-10">A guide to navigating the platform and understanding cyber incident data.</p>
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6 font-mono">GETTING STARTED</h2>
          <div className="grid gap-4">
            {[
              { step: '1', title: 'Browse the Dashboard', desc: 'The main page lists all tracked cyber incidents sorted by date. Filter by severity, attack type, or country.' },
              { step: '2', title: 'View Incident Details', desc: 'Click any incident row to see full details including attacker attribution, target information, and source links.' },
              { step: '3', title: 'Check the Heatmap', desc: 'The Attack Heatmap shows intensity of attacks per country over time, helping identify patterns.' }
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-zinc-800 rounded-2xl border border-zinc-700 p-5 flex gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 flex items-center justify-center font-bold font-mono shrink-0">{step}</div>
                <div>
                  <h3 className="font-bold text-white mb-1 font-mono">{title}</h3>
                  <p className="text-zinc-400 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xl font-bold text-white mb-6 font-mono">FREQUENTLY ASKED QUESTIONS</h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6">
                <h3 className="font-bold text-white mb-3">{q}</h3>
                <p className="text-zinc-400 leading-relaxed text-sm">{a}</p>
              </div>
            ))}
          </div>
        </section>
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
