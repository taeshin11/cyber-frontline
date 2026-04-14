import { promises as fs } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import VisitorCounter from '@/components/VisitorCounter'
import AdInContent from '@/components/ads/AdInContent'
import AdMobileSticky from '@/components/ads/AdMobileSticky'
import { setRequestLocale, getTranslations } from 'next-intl/server'

interface Incident {
  id: string
  date: string
  attacker_country: string
  attacker_actor: string
  target_country: string
  target_sector: string
  attack_type: string
  severity: string
  description: string
  source: string
  source_url: string
  conflict_link: string
  year_month: string
}

const severityStyle: Record<string, string> = {
  critical: 'font-mono text-sm px-3 py-1 rounded bg-red-500/20 text-red-400 border border-red-500/30',
  high: 'font-mono text-sm px-3 py-1 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30',
  medium: 'font-mono text-sm px-3 py-1 rounded bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  low: 'font-mono text-sm px-3 py-1 rounded bg-green-500/20 text-green-400 border border-green-500/30',
}

export async function generateStaticParams() {
  const locales = ['en', 'ko', 'ja', 'zh', 'es', 'fr', 'de', 'pt']
  const dataPath = path.join(process.cwd(), 'public/data/incidents.json')
  const raw = await fs.readFile(dataPath, 'utf-8')
  const incidents: Incident[] = JSON.parse(raw)
  return locales.flatMap(locale => incidents.map(i => ({ locale, id: i.id })))
}

export default async function IncidentPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params
  setRequestLocale(locale)
  const t = await getTranslations()

  const dataPath = path.join(process.cwd(), 'public/data/incidents.json')
  const raw = await fs.readFile(dataPath, 'utf-8')
  const incidents: Incident[] = JSON.parse(raw)
  const incident = incidents.find(i => i.id === id)
  if (!incident) notFound()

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

      <main className="max-w-4xl mx-auto px-4 py-8 flex-1">
        <Link href="/" className="text-sm text-cyan-500 hover:text-cyan-400 font-mono mb-6 inline-block">← Back to Dashboard</Link>

        <div className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-xs text-zinc-500 font-mono">{incident.id}</span>
              <h1 className="text-2xl font-black text-white mt-1 font-mono">
                {incident.attacker_country} <span className="text-cyan-400">→</span> {incident.target_country}
              </h1>
              <p className="text-zinc-400 mt-1 font-mono text-sm">{incident.date} · {incident.attack_type.toUpperCase()}</p>
            </div>
            <span className={severityStyle[incident.severity] ?? severityStyle.low}>{incident.severity.toUpperCase()}</span>
          </div>

          <p className="text-zinc-300 text-base mb-6 leading-relaxed">{incident.description}</p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-zinc-900/60 rounded-xl border border-zinc-700 p-4">
              <h3 className="text-xs text-cyan-400 font-mono mb-1 uppercase">Attacker</h3>
              <p className="text-white font-bold">{incident.attacker_country}</p>
              <p className="text-zinc-400 text-sm font-mono">{incident.attacker_actor}</p>
            </div>
            <div className="bg-zinc-900/60 rounded-xl border border-zinc-700 p-4">
              <h3 className="text-xs text-cyan-400 font-mono mb-1 uppercase">Target</h3>
              <p className="text-white font-bold">{incident.target_country}</p>
              <p className="text-zinc-400 text-sm capitalize">{incident.target_sector} sector</p>
            </div>
          </div>
        </div>

        <AdInContent />

        <div className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6">
          <h2 className="text-lg font-bold text-white mb-3 font-mono">CONFLICT CONTEXT</h2>
          <p className="text-zinc-400 mb-6 leading-relaxed">{incident.conflict_link}</p>
          <h2 className="text-lg font-bold text-white mb-2 font-mono">SOURCE</h2>
          <a href={incident.source_url} target="_blank" rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors">{incident.source}</a>
        </div>
      </main>

      <footer className="bg-zinc-950 text-zinc-500 mt-auto border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-white font-bold font-mono">CYBER FRONTLINE</div>
            <div className="text-xs text-zinc-600 mt-1">For informational purposes only.</div>
          </div>
          <VisitorCounter />
        </div>
      </footer>
      <AdMobileSticky />
    </div>
  )
}
