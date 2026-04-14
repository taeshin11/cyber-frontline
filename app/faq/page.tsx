import Link from 'next/link'
import VisitorCounter from '@/components/VisitorCounter'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How to Use & FAQ',
  description: 'Learn how to use Cyber Frontline. Frequently asked questions about our data, methodology, and features.',
  keywords: 'cyber warfare, state-sponsored attacks, cyber incidents, digital warfare, APT groups, how to use, FAQ, guide',
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/heatmap', label: 'Heatmap' },
  { href: '/about', label: 'About' },
]

const faqs = [
  {
    q: 'What is Cyber Frontline and who is it for?',
    a: 'Cyber Frontline is a free, publicly accessible intelligence platform that tracks state-sponsored cyber attacks, digital warfare operations, and cyber incident intelligence. It is designed for journalists, researchers, policy analysts, cybersecurity professionals, students, and anyone with a professional or personal interest in understanding digital warfare dynamics. No registration or payment is required.'
  },
  {
    q: 'Where does the data on this platform come from?',
    a: 'Our data is sourced from publicly available datasets including national CERTs, CISA advisories, Mandiant, CrowdStrike, MITRE ATT&CK, and verified cybersecurity research. We aggregate incident reports from reputable threat intelligence firms and government disclosures. Each data entry cites its primary source where possible.'
  },
  {
    q: 'How frequently is the data updated?',
    a: 'Breaking cyber incidents are updated within 24-48 hours of public disclosure and verification. Statistical summaries are reviewed weekly or monthly. The "last updated" timestamp on each data section indicates when that specific data was most recently refreshed.'
  },
  {
    q: 'Is this platform free to use?',
    a: 'Cyber Frontline is entirely free. We believe cyber threat intelligence should be accessible to everyone. We sustain the platform through advertising revenue. There are no paywalls, premium tiers, or registration requirements.'
  },
  {
    q: 'Can I use or cite data from Cyber Frontline in my research or reporting?',
    a: 'You are welcome to reference and cite our data provided you credit the platform and the original primary source. For academic publications, always cross-reference against primary sources. For partnership or bulk data access inquiries, contact us at contact@cyber-frontline.vercel.app.'
  }
]

export default function FaqPage() {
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
        <nav className="text-sm text-zinc-500 mb-8">
          <Link href="/" className="hover:text-zinc-300">Home</Link>
          <span className="mx-2">/</span>
          <span>How to Use &amp; FAQ</span>
        </nav>
        <h1 className="text-4xl font-bold text-white mb-4 font-mono">HOW TO USE CYBER FRONTLINE</h1>
        <p className="text-xl text-zinc-400 mb-10">A guide to navigating the platform and getting the most from our cyber threat intelligence data.</p>
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-6">Getting Started in 3 Steps</h2>
          <div className="grid gap-4">
            {[
              { step: '1', title: 'Explore the Dashboard', desc: 'Start on the homepage to get a high-level overview of current cyber threat activity. The main dashboard displays key metrics, recent incidents, and interactive visualizations that update regularly.' },
              { step: '2', title: 'Filter & Drill Down', desc: 'Use the filter controls to narrow data by attacker nation, target sector, attack type, or severity level. Click on any incident to access detailed information and sourced reports.' },
              { step: '3', title: 'Explore the Heatmap', desc: 'Use the attack heatmap to understand geographic patterns of cyber warfare. The heatmap shows attack origin and target countries, helping visualize the global cyber conflict landscape.' }
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-zinc-800 rounded-2xl border border-zinc-700 p-5 flex gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-400 text-zinc-900 flex items-center justify-center font-bold text-lg shrink-0">{step}</div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{title}</h3>
                  <p className="text-zinc-400 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-semibold text-white mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6">
                <h3 className="font-semibold text-white mb-3">{q}</h3>
                <p className="text-zinc-400 leading-relaxed text-sm">{a}</p>
              </div>
            ))}
          </div>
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
