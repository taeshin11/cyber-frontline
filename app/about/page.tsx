import Link from 'next/link'
import VisitorCounter from '@/components/VisitorCounter'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/heatmap', label: 'Heatmap' },
  { href: '/about', label: 'About' },
]

export default function AboutPage() {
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
      <main className="max-w-4xl mx-auto px-4 py-12 flex-1">
        <Link href="/" className="text-sm text-cyan-500 hover:text-cyan-400 font-mono mb-6 inline-block">← Back</Link>
        <h1 className="text-3xl font-black text-white mb-6 font-mono">ABOUT CYBER FRONTLINE</h1>
        <div className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6 space-y-4">
          <p className="text-zinc-300">Cyber Frontline tracks state-sponsored and geopolitically-linked cyber attacks, showing the digital dimension of armed conflicts worldwide.</p>
          <p className="text-zinc-300">We aggregate incident reports from national CERTs, CISA, cybersecurity researchers, and reputable threat intelligence firms.</p>
          <p className="text-zinc-400 text-sm">Data is for informational purposes. Attribution in cybersecurity is complex and contested — we note the prevailing expert consensus where available.</p>
        </div>

        <section className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6 mt-6">
          <h2 className="text-2xl font-semibold text-zinc-100 mb-4">Our Team &amp; Independence</h2>
          <p className="text-zinc-300 leading-relaxed mb-4">The platform was developed by a team of data engineers, journalists, and security researchers passionate about making conflict intelligence accessible to the public. Our backgrounds span open-source intelligence (OSINT), data visualization, and international security studies.</p>
          <p className="text-zinc-300 leading-relaxed">We are not affiliated with any government, military organization, or political group. Our work is funded entirely through advertising revenue, allowing us to remain independent and freely accessible to all users worldwide.</p>
        </section>

        <section className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6 mt-6">
          <h2 className="text-2xl font-semibold text-zinc-100 mb-4">Continuous Monitoring vs. News Cycles</h2>
          <p className="text-zinc-300 leading-relaxed mb-4">Traditional news media covers conflicts reactively — a story today, silence tomorrow. Cyber Frontline provides continuous, structured monitoring that persists beyond news cycles. Where newspapers provide narrative, we provide data. Where TV coverage provides emotion, we provide quantified context.</p>
          <p className="text-zinc-300 leading-relaxed">Our structured data format makes it easy for researchers to track trends over time, compare conflicts across regions, and identify patterns that would be invisible in unstructured reporting.</p>
        </section>
      </main>
      <footer className="bg-zinc-950 text-zinc-500 mt-auto border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm border-t border-zinc-700 pt-6 mb-4 mt-4">
            <a href="/about" className="hover:text-white transition-colors">About Us</a>
            <a href="/faq" className="hover:text-white transition-colors">How to Use &amp; FAQ</a>
            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-white font-bold font-mono">CYBER FRONTLINE</div>
              <div className="text-xs text-zinc-600 mt-1">For informational purposes only.</div>
            </div>
            <VisitorCounter />
          </div>
        </div>
      </footer>
    </div>
  )
}
