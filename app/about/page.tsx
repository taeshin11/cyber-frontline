import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link href="/" className="text-sm text-gray-400 hover:text-green-400">← Back</Link>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-6">About Cyber Frontline</h1>
        <div className="bg-gray-900 rounded-xl border border-gray-700 p-6 space-y-4">
          <p className="text-gray-300">Cyber Frontline tracks state-sponsored and geopolitically-linked cyber attacks, showing the digital dimension of armed conflicts worldwide.</p>
          <p className="text-gray-300">We aggregate incident reports from national CERTs, CISA, cybersecurity researchers, and reputable threat intelligence firms.</p>
          <p className="text-gray-400 text-sm">Data is for informational purposes. Attribution in cybersecurity is complex and contested — we note the prevailing expert consensus where available.</p>
        </div>
      </main>
    </div>
  )
}
