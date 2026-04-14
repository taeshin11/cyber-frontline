interface Incident {
  attacker_country: string
  year_month: string
}

interface Props {
  incidents: Incident[]
}

function getLastNMonths(n: number): string[] {
  const months: string[] = []
  const now = new Date(2026, 3, 14) // April 2026
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }
  return months
}

function getCellClass(count: number): string {
  if (count === 0) return 'bg-zinc-700/30'
  if (count <= 2) return 'bg-cyan-900/50 border border-cyan-700/30 text-cyan-300'
  if (count <= 5) return 'bg-cyan-600/40 border border-cyan-500/50 text-cyan-200'
  return 'bg-cyan-400/60 border border-cyan-300/50 text-white'
}

export default function CSSHeatmap({ incidents }: Props) {
  const months = getLastNMonths(12)
  const attackers = [...new Set(incidents.map(i => i.attacker_country))].sort()

  const countMap: Record<string, Record<string, number>> = {}
  attackers.forEach(a => {
    countMap[a] = {}
    months.forEach(m => { countMap[a][m] = 0 })
  })
  incidents.forEach(i => {
    if (countMap[i.attacker_country] && countMap[i.attacker_country][i.year_month] !== undefined) {
      countMap[i.attacker_country][i.year_month]++
    }
  })

  return (
    <div className="overflow-x-auto">
      <div className="min-w-max">
        <div className="flex items-center mb-3">
          <div className="w-36 text-xs text-zinc-500 font-mono font-semibold uppercase tracking-wider">Attacker</div>
          {months.map(m => (
            <div key={m} className="w-16 text-center text-xs text-zinc-500 font-mono">
              {m.slice(5)}
            </div>
          ))}
        </div>
        {attackers.map(attacker => (
          <div key={attacker} className="flex items-center mb-1.5">
            <div className="w-36 text-sm text-zinc-300 font-medium pr-2 truncate font-mono">{attacker}</div>
            {months.map(m => {
              const count = countMap[attacker][m] ?? 0
              return (
                <div
                  key={m}
                  className={`w-16 h-10 flex items-center justify-center text-xs font-bold rounded-lg mx-0.5 transition-colors ${getCellClass(count)}`}
                  title={`${attacker} → ${m}: ${count} incident${count !== 1 ? 's' : ''}`}
                >
                  {count > 0 ? count : ''}
                </div>
              )
            })}
          </div>
        ))}
        <div className="flex items-center gap-4 mt-5 text-xs text-zinc-500 font-mono">
          <span className="font-semibold">LEGEND:</span>
          <span className="flex items-center gap-1"><span className="inline-block w-4 h-4 bg-zinc-700/30 rounded"></span> 0</span>
          <span className="flex items-center gap-1"><span className="inline-block w-4 h-4 bg-cyan-900/50 border border-cyan-700/30 rounded"></span> 1–2</span>
          <span className="flex items-center gap-1"><span className="inline-block w-4 h-4 bg-cyan-600/40 border border-cyan-500/50 rounded"></span> 3–5</span>
          <span className="flex items-center gap-1"><span className="inline-block w-4 h-4 bg-cyan-400/60 border border-cyan-300/50 rounded"></span> 6+</span>
        </div>
      </div>
    </div>
  )
}
