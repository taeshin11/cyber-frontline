import { promises as fs } from 'fs'
import path from 'path'
import { Link } from '@/i18n/navigation'
import CSSHeatmap from '@/components/CSSHeatmap'
import VisitorCounter from '@/components/VisitorCounter'
import AdInContent from '@/components/ads/AdInContent'
import { setRequestLocale, getTranslations } from 'next-intl/server'

export default async function HeatmapPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()

  const dataPath = path.join(process.cwd(), 'public/data/incidents.json')
  const raw = await fs.readFile(dataPath, 'utf-8')
  const incidents = JSON.parse(raw)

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

      <main className="max-w-7xl mx-auto px-4 py-8 flex-1">
        <Link href="/" className="text-sm text-cyan-500 hover:text-cyan-400 font-mono mb-6 inline-block">← Back to Dashboard</Link>
        <div className="mb-6">
          <h1 className="text-3xl font-black text-white mb-2 font-mono">ATTACK INTENSITY HEATMAP</h1>
          <p className="text-zinc-400">Cyber incidents per attacker country over the last 12 months. Brighter = more attacks.</p>
        </div>

        <div className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6">
          <CSSHeatmap incidents={incidents} />
        </div>

        <AdInContent />

        <div className="mt-6 bg-zinc-800 rounded-2xl border border-zinc-700 p-6">
          <h2 className="text-lg font-bold text-white mb-3 font-mono">HOW TO READ THIS HEATMAP</h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Each row represents a state-linked attacker nation. Each column represents a month.
            Cell color intensity represents the number of documented cyber incidents originating from that country.
            This reflects documented, attributed incidents only — actual attack volumes are significantly higher.
          </p>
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
    </div>
  )
}
