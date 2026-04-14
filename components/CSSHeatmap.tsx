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

function getCellColor(count: number): string {
  if (count === 0) return 'bg-gray-50'
  if (count <= 2) return 'bg-orange-100'
  if (count <= 5) return 'bg-orange-300'
  return 'bg-red-500 text-white'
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
        <div className="flex items-center mb-2">
          <div className="w-36 text-xs text-gray-500 font-semibold">Attacker Country</div>
          {months.map(m => (
            <div key={m} className="w-16 text-center text-xs text-gray-500 font-mono">
              {m.slice(5)}
            </div>
          ))}
        </div>
        {attackers.map(attacker => (
          <div key={attacker} className="flex items-center mb-1">
            <div className="w-36 text-sm text-gray-700 font-medium pr-2 truncate">{attacker}</div>
            {months.map(m => {
              const count = countMap[attacker][m] ?? 0
              return (
                <div
                  key={m}
                  className={`w-16 h-10 flex items-center justify-center text-xs font-bold rounded mx-0.5 border border-gray-100 ${getCellColor(count)}`}
                  title={`${attacker} → ${m}: ${count} incident${count !== 1 ? 's' : ''}`}
                >
                  {count > 0 ? count : ''}
                </div>
              )
            })}
          </div>
        ))}
        <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
          <span className="font-semibold">Legend:</span>
          <span><span className="inline-block w-4 h-4 bg-gray-50 border border-gray-200 rounded"></span> 0</span>
          <span><span className="inline-block w-4 h-4 bg-orange-100 rounded"></span> 1–2</span>
          <span><span className="inline-block w-4 h-4 bg-orange-300 rounded"></span> 3–5</span>
          <span><span className="inline-block w-4 h-4 bg-red-500 rounded"></span> 6+</span>
        </div>
      </div>
    </div>
  )
}
