import { promises as fs } from 'fs'
import path from 'path'
import IncidentTable from '@/components/IncidentTable'
import AdHeader from '@/components/ads/AdHeader'
import AdInContent from '@/components/ads/AdInContent'
import AdMobileSticky from '@/components/ads/AdMobileSticky'
import VisitorCounter from '@/components/VisitorCounter'
import Link from 'next/link'

export default async function Home() {
  const dataPath = path.join(process.cwd(), 'public/data/incidents.json')
  const raw = await fs.readFile(dataPath, 'utf-8')
  const incidents = JSON.parse(raw)

  const critical = incidents.filter((i: { severity: string }) => i.severity === 'critical').length
  const attackers = new Set(incidents.map((i: { attacker_country: string }) => i.attacker_country)).size
  const targets = new Set(incidents.map((i: { target_country: string }) => i.target_country)).size

  return (
    <div className="min-h-screen bg-gray-950">
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-green-400">⚡ Cyber Frontline</h1>
            <p className="text-xs text-gray-400">Geopolitical Cyber Attack Dashboard</p>
          </div>
          <nav className="flex gap-4 text-sm">
            <Link href="/heatmap" className="text-gray-300 hover:text-green-400">Heatmap</Link>
            <Link href="/about" className="text-gray-300 hover:text-green-400">About</Link>
          </nav>
        </div>
        <div className="max-w-7xl mx-auto px-4">
          <AdHeader />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Cyber Attacks Dashboard</h2>
          <p className="text-gray-400 mb-4">State-sponsored and geopolitically-linked cyber incidents, updated continuously.</p>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="text-3xl font-bold text-green-400">{incidents.length}</div>
              <div className="text-sm text-gray-400">Total Incidents</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-red-900">
              <div className="text-3xl font-bold text-red-400">{critical}</div>
              <div className="text-sm text-gray-400">Critical</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="text-3xl font-bold text-yellow-400">{attackers} → {targets}</div>
              <div className="text-sm text-gray-400">Attacker→Target Countries</div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <Link href="/heatmap" className="text-green-400 hover:text-green-300 text-sm font-medium">
              View Attack Heatmap →
            </Link>
            <VisitorCounter />
          </div>
        </div>

        <AdInContent />

        <IncidentTable incidents={incidents} />
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          <p>Cyber Frontline — Data from CISA, CERT agencies, and reputable threat intelligence sources.</p>
        </div>
      </footer>
      <AdMobileSticky />
    </div>
  )
}
