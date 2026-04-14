import { promises as fs } from 'fs'
import path from 'path'
import IncidentTable from '@/components/IncidentTable'
import AdHeader from '@/components/ads/AdHeader'
import AdInContent from '@/components/ads/AdInContent'
import AdMobileSticky from '@/components/ads/AdMobileSticky'
import VisitorCounter from '@/components/VisitorCounter'
import { Link } from '@/i18n/navigation'
import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

export const metadata: Metadata = {
  title: 'Cyber Frontline | Real-Time Conflict Intelligence',
  description: 'Tracking state-sponsored cyber attacks, digital warfare operations, and cyber incident intelligence',
  keywords: 'cyber warfare, state-sponsored attacks, cyber incidents, digital warfare, APT groups',
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()

  const dataPath = path.join(process.cwd(), 'public/data/incidents.json')
  const raw = await fs.readFile(dataPath, 'utf-8')
  const incidents = JSON.parse(raw)

  const critical = incidents.filter((i: { severity: string }) => i.severity === 'critical').length
  const attackers = new Set(incidents.map((i: { attacker_country: string }) => i.attacker_country)).size
  const targets = new Set(incidents.map((i: { target_country: string }) => i.target_country)).size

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

      <section className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-cyan-950/30 text-white py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="font-mono text-cyan-400 text-xs uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400 rounded-sm animate-pulse"></span>
            MONITORING ACTIVE THREATS
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            <span className="text-white">CYBER</span>
            <span className="text-cyan-400"> FRONTLINE</span>
          </h1>
          <p className="text-zinc-400 text-base max-w-2xl mb-8">{t('home.subtitle')}</p>
          <div className="flex flex-wrap gap-3">
            {[
              { value: incidents.length, label: 'Total Incidents', accent: 'text-cyan-400' },
              { value: critical, label: 'Critical', accent: 'text-red-400' },
              { value: attackers, label: 'Attacker Nations', accent: 'text-cyan-400' },
              { value: targets, label: 'Target Nations', accent: 'text-cyan-400' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl px-5 py-4 text-center min-w-[100px]">
                <div className={`text-3xl font-black ${stat.accent}`}>{stat.value}</div>
                <div className="text-xs text-zinc-400 mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-8 flex-1">
        <AdHeader />

        <div className="flex items-center justify-between mb-6">
          <Link href="/heatmap" className="text-cyan-400 hover:text-cyan-300 text-sm font-mono font-medium">
            View Attack Heatmap →
          </Link>
          <VisitorCounter />
        </div>

        <AdInContent />

        <IncidentTable incidents={incidents} />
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
      <AdMobileSticky />
    </div>
  )
}
