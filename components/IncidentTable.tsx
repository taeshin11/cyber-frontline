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

const severityStyle: Record<string, string> = {
  critical: 'font-mono text-xs px-2 py-1 rounded bg-red-500/20 text-red-400 border border-red-500/30',
  high: 'font-mono text-xs px-2 py-1 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30',
  medium: 'font-mono text-xs px-2 py-1 rounded bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  low: 'font-mono text-xs px-2 py-1 rounded bg-green-500/20 text-green-400 border border-green-500/30',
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

  const selectClass = "px-3 py-1.5 rounded-lg border border-zinc-700 text-sm bg-zinc-800 text-zinc-300 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4 p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700">
        <select value={attacker} onChange={e => setAttacker(e.target.value)} className={selectClass}>
          <option value="">All Attackers</option>
          {attackers.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <select value={target} onChange={e => setTarget(e.target.value)} className={selectClass}>
          <option value="">All Targets</option>
          {targets.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={sector} onChange={e => setSector(e.target.value)} className={selectClass}>
          <option value="">All Sectors</option>
          {sectors.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={attackType} onChange={e => setAttackType(e.target.value)} className={selectClass}>
          <option value="">All Types</option>
          {attackTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={severity} onChange={e => setSeverity(e.target.value)} className={selectClass}>
          <option value="">All Severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        {(attacker || target || sector || attackType || severity) && (
          <button onClick={() => { setAttacker(''); setTarget(''); setSector(''); setAttackType(''); setSeverity('') }}
            className="px-3 py-1.5 rounded-lg border border-zinc-600 text-sm bg-zinc-700 text-zinc-300 hover:bg-zinc-600 transition-colors">
            Clear
          </button>
        )}
        <span className="ml-auto text-sm text-zinc-500 font-mono self-center">{filtered.length} incidents</span>
      </div>

      <div className="bg-zinc-800 rounded-2xl border border-zinc-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-900/50 border-b border-zinc-700">
            <tr>
              <th className="text-cyan-400 text-xs font-mono uppercase tracking-wider px-4 py-3 text-left">Date</th>
              <th className="text-cyan-400 text-xs font-mono uppercase tracking-wider px-4 py-3 text-left">Attacker</th>
              <th className="text-cyan-400 text-xs font-mono uppercase tracking-wider px-4 py-3 text-left">Target</th>
              <th className="text-cyan-400 text-xs font-mono uppercase tracking-wider px-4 py-3 text-left hidden md:table-cell">Sector</th>
              <th className="text-cyan-400 text-xs font-mono uppercase tracking-wider px-4 py-3 text-left hidden md:table-cell">Type</th>
              <th className="text-cyan-400 text-xs font-mono uppercase tracking-wider px-4 py-3 text-left">Severity</th>
              <th className="text-cyan-400 text-xs font-mono uppercase tracking-wider px-4 py-3 text-left hidden lg:table-cell">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-700/50">
            {filtered.map((incident) => (
              <tr key={incident.id} className="hover:bg-zinc-700/30 transition-colors">
                <td className="px-4 py-3 font-mono text-zinc-300 text-sm whitespace-nowrap">{incident.date}</td>
                <td className="px-4 py-3">
                  <Link href={`/incident/${incident.id}`} className="hover:text-cyan-400 transition-colors group">
                    <div className="font-semibold text-zinc-200 group-hover:text-cyan-400">{incident.attacker_country}</div>
                    <div className="text-xs text-zinc-500 font-mono">{incident.attacker_actor}</div>
                  </Link>
                </td>
                <td className="px-4 py-3 font-semibold text-zinc-200">{incident.target_country}</td>
                <td className="px-4 py-3 text-zinc-400 hidden md:table-cell capitalize text-xs">{incident.target_sector}</td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className="bg-zinc-700/50 text-zinc-400 border border-zinc-600 px-2 py-0.5 rounded text-xs font-mono capitalize">{incident.attack_type}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={severityStyle[incident.severity] ?? severityStyle.low}>
                    {incident.severity.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell">
                  <a href={incident.source_url} target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-cyan-400 text-xs transition-colors">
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
