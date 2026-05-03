export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          GDPR Compliance Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Audit Your Site for{' '}
          <span className="text-[#58a6ff]">GDPR Cookie Violations</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Crawl any website to detect missing consent banners, illegal pre-consent tracking, and non-compliant cookie implementations — before regulators do.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Auditing — $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[['500+', 'Sites Audited'], ['99%', 'Detection Rate'], ['<2min', 'Per Scan']].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#30363d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid sm:grid-cols-3 gap-6 text-center">
          {[
            ['Cookie Scanner', 'Detects all cookies set before and after consent, categorised by type.'],
            ['Consent Banner Check', 'Verifies presence, wording, and legal validity of your consent UI.'],
            ['Scheduled Scans', 'Automate recurring audits and get alerts when violations appear.'],
          ].map(([title, desc]) => (
            <div key={title as string}>
              <div className="text-[#58a6ff] font-semibold mb-2">{title}</div>
              <div className="text-sm text-[#8b949e]">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-8 text-sm">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-3">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited URL audits',
              'Full cookie inventory report',
              'Consent banner validation',
              'Pre-consent tracking detection',
              'Scheduled recurring scans',
              'Email alerts on violations',
              'PDF compliance reports',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              'What exactly does the auditor check?',
              'It crawls your site with a headless browser, records every cookie set before and after consent interaction, checks for a valid consent banner, and flags any third-party trackers firing without explicit user consent — all mapped against GDPR Article 5 and ePrivacy requirements.',
            ],
            [
              'Do I need to install anything on my site?',
              'No. You simply submit your URL. Our crawler visits your site externally, just like a regulator or user would, so there is nothing to install or configure on your end.',
            ],
            [
              'What happens if violations are found?',
              'You receive a detailed report listing each violation, the offending cookie or script, its category, and actionable remediation steps. Scheduled scans will email you whenever new violations are detected.',
            ],
          ].map(([q, a]) => (
            <div key={q as string} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-6 text-center text-xs text-[#8b949e]">
        © {new Date().getFullYear()} GDPR Cookie Consent Auditor. Not legal advice.
      </footer>
    </main>
  )
}
