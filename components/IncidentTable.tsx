'use client'
import { useState } from 'react'
import Link from 'next/link'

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

const severityConfig: Record<string, string> = {
  critical: 'bg-red-100 text-red-800',
  high: 'bg-orange-100 text-orange-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-green-100 text-green-800',
}

interface Props {
  incidents: Incident[]
}

export default function IncidentTable({ incidents }: Props) {
  const [attacker, setAttacker] = useState('')
  const [target, setTarget] = useState('')
  const [sector, setSector] = useState('')
  const [attackType, setAttackType] = useState('')
  const [severity, setSeverity] = useState('')

  const attackers = [...new Set(incidents.map(i => i.attacker_country))].sort()
  const targets = [...new Set(incidents.map(i => i.target_country))].sort()
  const sectors = [...new Set(incidents.map(i => i.target_sector))].sort()
  const attackTypes = [...new Set(incidents.map(i => i.attack_type))].sort()

  const filtered = incidents.filter(i =>
    (!attacker || i.attacker_country === attacker) &&
    (!target || i.target_country === target) &&
    (!sector || i.target_sector === sector) &&
    (!attackType || i.attack_type === attackType) &&
    (!severity || i.severity === severity)
  )

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <select value={attacker} onChange={e => setAttacker(e.target.value)} className="px-3 py-1.5 rounded border border-gray-300 text-sm bg-white">
          <option value="">All Attackers</option>
          {attackers.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <select value={target} onChange={e => setTarget(e.target.value)} className="px-3 py-1.5 rounded border border-gray-300 text-sm bg-white">
          <option value="">All Targets</option>
          {targets.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={sector} onChange={e => setSector(e.target.value)} className="px-3 py-1.5 rounded border border-gray-300 text-sm bg-white">
          <option value="">All Sectors</option>
          {sectors.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={attackType} onChange={e => setAttackType(e.target.value)} className="px-3 py-1.5 rounded border border-gray-300 text-sm bg-white">
          <option value="">All Types</option>
          {attackTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={severity} onChange={e => setSeverity(e.target.value)} className="px-3 py-1.5 rounded border border-gray-300 text-sm bg-white">
          <option value="">All Severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        {(attacker || target || sector || attackType || severity) && (
          <button onClick={() => { setAttacker(''); setTarget(''); setSector(''); setAttackType(''); setSeverity('') }}
            className="px-3 py-1.5 rounded border border-gray-300 text-sm bg-white text-gray-600 hover:bg-gray-100">
            Clear
          </button>
        )}
        <span className="ml-auto text-sm text-gray-500 self-center">{filtered.length} incidents</span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-800 text-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Attacker</th>
              <th className="px-4 py-3 text-left">Target Country</th>
              <th className="px-4 py-3 text-left hidden md:table-cell">Sector</th>
              <th className="px-4 py-3 text-left hidden md:table-cell">Type</th>
              <th className="px-4 py-3 text-left">Severity</th>
              <th className="px-4 py-3 text-left hidden lg:table-cell">Source</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((incident, i) => (
              <tr key={incident.id} className={`border-b border-gray-100 hover:bg-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{incident.date}</td>
                <td className="px-4 py-3">
                  <Link href={`/incident/${incident.id}`} className="hover:text-blue-600">
                    <div className="font-medium text-gray-900">{incident.attacker_country}</div>
                    <div className="text-xs text-gray-500">{incident.attacker_actor}</div>
                  </Link>
                </td>
                <td className="px-4 py-3 font-medium text-gray-900">{incident.target_country}</td>
                <td className="px-4 py-3 text-gray-600 hidden md:table-cell capitalize">{incident.target_sector}</td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs capitalize">{incident.attack_type}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${severityConfig[incident.severity]}`}>
                    {incident.severity.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell">
                  <a href={incident.source_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-xs">
                    {incident.source}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
