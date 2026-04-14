import Link from 'next/link'
import VisitorCounter from '@/components/VisitorCounter'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Cyber Frontline Terms of Service — the rules and conditions governing use of our platform.',
  keywords: 'terms of service, terms of use, user agreement, legal',
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/heatmap', label: 'Heatmap' },
  { href: '/about', label: 'About' },
]

const sections = [
  { title: '1. Acceptance of Terms', content: 'By accessing or using Cyber Frontline ("the Service") at cyber-frontline.vercel.app, you agree to be bound by these Terms of Service. If you do not agree, please do not use the Service. We reserve the right to modify these terms at any time; continued use constitutes acceptance.' },
  { title: '2. Description of Service', content: 'Cyber Frontline is a free, publicly accessible web platform that tracks state-sponsored cyber attacks, digital warfare operations, and cyber incident intelligence. The Service is provided for informational and educational purposes only. We do not charge fees and require no user registration.' },
  { title: '3. Disclaimer of Warranties', content: 'THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND. We do not warrant that data is complete, accurate, current, or error-free. Cyber threat attribution is inherently uncertain and contested. ALL DATA IS FOR INFORMATIONAL PURPOSES ONLY AND DOES NOT CONSTITUTE MILITARY ADVICE, LEGAL ADVICE, FINANCIAL ADVICE, OR PROFESSIONAL INTELLIGENCE ANALYSIS. Independently verify information before making decisions based on it.' },
  { title: '4. Limitation of Liability', content: 'TO THE FULLEST EXTENT PERMITTED BY LAW, CYBER FRONTLINE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES resulting from your use of the Service. Our total liability shall not exceed $0, as the Service is provided entirely free of charge.' },
  { title: '5. Accuracy of Information', content: 'We strive to present accurate, up-to-date information from reliable sources. However, we make no guarantees about timeliness, accuracy, completeness, or suitability for any purpose. Cyber attack attribution is complex and we rely on prevailing expert consensus. We are not responsible for errors in underlying third-party data sources.' },
  { title: '6. Intellectual Property', content: 'The design, layout, and original written content of Cyber Frontline are protected by copyright. Underlying cyber incident data is subject to its original source licenses. You may reference and cite information for non-commercial, educational, or journalistic purposes with attribution. Systematic scraping or commercial republication without permission is prohibited.' },
  { title: '7. Prohibited Uses', content: 'You agree not to: (a) use the Service for illegal activities; (b) attempt unauthorized access to any system; (c) systematically harvest data using automated tools without permission; (d) use the Service to spread disinformation; (e) interfere with or disrupt the Service.' },
  { title: '8. Third-Party Content', content: 'The Service may display advertising (including Google AdSense) and links to external websites. We are not responsible for third-party content or privacy practices. Third-party advertisers are responsible for their ad content.' },
  { title: '9. Governing Law', content: 'These Terms shall be governed by applicable law. Disputes shall be resolved through good-faith negotiation before any legal action is taken.' },
  { title: '10. Contact', content: 'For questions about these Terms of Service, contact us at contact@cyber-frontline.vercel.app.' },
]

export default function TermsPage() {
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
          <span>Terms of Service</span>
        </nav>
        <h1 className="text-4xl font-bold text-white mb-3">Terms of Service</h1>
        <p className="text-zinc-500 mb-10">Last updated: April 2025</p>
        <div className="space-y-4">
          {sections.map(({ title, content }) => (
            <section key={title} className="bg-zinc-800 rounded-2xl border border-zinc-700 p-6">
              <h2 className="text-xl font-semibold text-white mb-3">{title}</h2>
              <p className="text-zinc-400 leading-relaxed text-sm">{content}</p>
            </section>
          ))}
        </div>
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
