import { promises as fs } from 'fs'
import path from 'path'
import Link from 'next/link'
import CSSHeatmap from '@/components/CSSHeatmap'
import AdInContent from '@/components/ads/AdInContent'

export default async function HeatmapPage() {
  const dataPath = path.join(process.cwd(), 'public/data/incidents.json')
  const raw = await fs.readFile(dataPath, 'utf-8')
  const incidents = JSON.parse(raw)

  return (
    <div className="min-h-screen bg-gray-950">
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/" className="text-sm text-gray-400 hover:text-green-400">← Back to Dashboard</Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">Attack Intensity Heatmap</h1>
        <p className="text-gray-400 mb-6">Cyber incidents per attacker country over the last 12 months. Darker = more attacks.</p>

        <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
          <CSSHeatmap incidents={incidents} />
        </div>

        <AdInContent />

        <div className="mt-6 bg-gray-900 rounded-xl border border-gray-700 p-6">
          <h2 className="text-xl font-bold text-white mb-3">How to Read This Heatmap</h2>
          <p className="text-gray-400 text-sm">
            Each row represents a state-linked attacker nation. Each column represents a month.
            Cell color intensity represents the number of documented cyber incidents originating from that country.
            This reflects documented, attributed incidents only — actual attack volumes are significantly higher.
          </p>
        </div>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 mt-16 py-6 text-center text-sm text-gray-500">
        <Link href="/" className="hover:text-green-400">← Back to Cyber Frontline Dashboard</Link>
      </footer>
    </div>
  )
}
