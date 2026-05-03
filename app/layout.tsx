import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GDPR Cookie Consent Auditor — Detect Compliance Violations',
  description: 'Crawl your website to detect GDPR cookie compliance violations, missing consent banners, and illegal tracking before consent. Stay compliant and avoid fines.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="072a707b-b99f-455d-88cb-eebd494f5a35"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
