import type { Metadata, Viewport } from 'next'
import { Hanken_Grotesk, Outfit, Reem_Kufi } from 'next/font/google'
import { education, site, skills, socials } from '@/data/portfolio'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' })
// Only for the word نبراس, so it is not worth preloading.
const kufi = Reem_Kufi({ subsets: ['arabic'], weight: '500', variable: '--font-kufi', preload: false })

const title = 'Rahil Alam | Full Stack Developer & AI Enthusiast | Nibras'
const description =
  'Portfolio of Rahil Alam, a Full Stack Developer and AI Enthusiast building scalable MERN applications, agentic AI systems and creative digital experiences.'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    'Rahil Alam', 'Nibras', 'portfolio', 'full stack developer', 'MERN developer', 'AI developer',
    'agentic AI', 'generative AI', 'Next.js', 'React', 'Node.js', 'India',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'Nibras', locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = { themeColor: '#0b0a0d', colorScheme: 'dark' }

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: 'Full Stack Developer',
  address: { '@type': 'PostalAddress', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: education[0].school },
  knowsAbout: [...new Set(skills.flatMap((s) => s.items))],
  sameAs: socials.map((s) => s.href),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${outfit.variable} ${hanken.variable} ${kufi.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Content is only hidden for reveal effects once we know scripts run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  )
}
