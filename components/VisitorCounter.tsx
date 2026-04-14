'use client'
import { useEffect, useState } from 'react'
export default function VisitorCounter() {
  const [c, setC] = useState({ today: 0, total: 0 })
  useEffect(() => { fetch('/api/visitor', { method: 'POST' }).then(r => r.json()).then(setC) }, [])
  return (
    <div className="text-xs text-zinc-500 font-mono flex gap-4">
      <span>Today: <strong className="text-zinc-300">{c.today.toLocaleString()}</strong></span>
      <span>Total: <strong className="text-zinc-300">{c.total.toLocaleString()}</strong></span>
    </div>
  )
}
