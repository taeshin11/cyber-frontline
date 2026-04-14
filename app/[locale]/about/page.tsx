import { Link } from '@/i18n/navigation'
import VisitorCounter from '@/components/VisitorCounter'
import { setRequestLocale, getTranslations } from 'next-intl/server'

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()

  const navLinks = [
    { href: '/' as const, label: t('nav.home') },
    { href: '/heatmap' as const, label: t('nav.heatmap') },
    { href: '/about' as const, label: t('nav.about') },
  ]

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
        <Link href="/" className="text-sm text-cyan-500 hover:text-cyan-400 font-mono mb-6 inline-block">← Back to Dashboard</Link>
        <h1 className="text-3xl font-black text-white mb-6 font-mono">ABOUT CYBER FRONTLINE</h1>
        <div className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6 space-y-4">
          <p className="text-zinc-300">Cyber Frontline tracks state-sponsored cyber attacks and digital warfare operations linked to active geopolitical conflicts. We compile incident reports from security researchers, government disclosures, and reputable cybersecurity firms.</p>
          <p className="text-zinc-300">Our goal is transparency in digital warfare — helping researchers, journalists, and policymakers understand the cyber dimension of modern conflicts.</p>
          <p className="text-zinc-500 text-sm">All data is for informational purposes only. Attribution in cyber operations is inherently complex and contested.</p>
        </div>

        <section className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6 mt-6">
          <h2 className="text-xl font-bold text-white mb-4 font-mono">TEAM &amp; INDEPENDENCE</h2>
          <p className="text-zinc-400 leading-relaxed mb-4">The platform was developed by a team of data engineers, security researchers, and journalists passionate about making cyber conflict intelligence accessible. We are not affiliated with any government, military, or intelligence organization.</p>
          <p className="text-zinc-400 leading-relaxed">Our work is funded through advertising revenue, allowing us to remain independent and freely accessible.</p>
        </section>
      </main>
      <footer className="bg-zinc-950 text-zinc-500 mt-auto border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm border-t border-zinc-700 pt-6 mb-4 mt-4">
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/faq" className="hover:text-white transition-colors">How to Use &amp; FAQ</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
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
