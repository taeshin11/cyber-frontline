import { promises as fs } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import AdInContent from '@/components/ads/AdInContent'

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

const severityConfig: Record<string, { label: string; className: string }> = {
  critical: { label: 'CRITICAL', className: 'bg-red-100 text-red-800' },
  high: { label: 'HIGH', className: 'bg-orange-100 text-orange-800' },
  medium: { label: 'MEDIUM', className: 'bg-yellow-100 text-yellow-800' },
  low: { label: 'LOW', className: 'bg-green-100 text-green-800' },
}

export async function generateStaticParams() {
  const dataPath = path.join(process.cwd(), 'public/data/incidents.json')
  const raw = await fs.readFile(dataPath, 'utf-8')
  const incidents: Incident[] = JSON.parse(raw)
  return incidents.map(i => ({ id: i.id }))
}

export default async function IncidentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const dataPath = path.join(process.cwd(), 'public/data/incidents.json')
  const raw = await fs.readFile(dataPath, 'utf-8')
  const incidents: Incident[] = JSON.parse(raw)
  const incident = incidents.find(i => i.id === id)
  if (!incident) notFound()

  const cfg = severityConfig[incident.severity] ?? severityConfig.medium

  return (
    <div className="min-h-screen bg-gray-950">
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link href="/" className="text-sm text-gray-400 hover:text-green-400">← Back to Dashboard</Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-gray-900 rounded-xl border border-gray-700 p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-xs text-gray-500 font-mono">{incident.id}</span>
              <h1 className="text-2xl font-bold text-white mt-1">
                {incident.attacker_country} → {incident.target_country}
              </h1>
              <p className="text-gray-400 mt-1">{incident.date} · {incident.attack_type.toUpperCase()}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-bold ${cfg.className}`}>{cfg.label}</span>
          </div>

          <p className="text-gray-300 text-lg mb-6">{incident.description}</p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-xs text-gray-500 mb-1">Attacker</h3>
              <p className="text-white font-semibold">{incident.attacker_country}</p>
              <p className="text-gray-400 text-sm">{incident.attacker_actor}</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-xs text-gray-500 mb-1">Target</h3>
              <p className="text-white font-semibold">{incident.target_country}</p>
              <p className="text-gray-400 text-sm capitalize">{incident.target_sector} sector</p>
            </div>
          </div>
        </div>

        <AdInContent />

        <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
          <h2 className="text-xl font-bold text-white mb-3">Conflict Context</h2>
          <p className="text-gray-400 mb-4">{incident.conflict_link}</p>
          <h2 className="text-xl font-bold text-white mb-3">Source</h2>
          <a href={incident.source_url} target="_blank" rel="noopener noreferrer"
            className="text-green-400 hover:underline">{incident.source}</a>
        </div>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 mt-12 py-6 text-center text-sm text-gray-500">
        <Link href="/" className="hover:text-green-400">← Back to Cyber Frontline</Link>
      </footer>
    </div>
  )
}
