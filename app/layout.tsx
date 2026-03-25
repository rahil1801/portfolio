import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'Nibras | Rahil Alam',
  description: 'Explore the portfolio of Rahil, a Full-Stack MERN developer and creative designer. Showcasing web applications, real-time projects, UI/UX designs, and innovative solutions.',
  keywords: [
    "Rahil",
    "portfolio",
    "MERN developer",
    "full-stack developer",
    "web developer",
    "JavaScript",
    "React",
    "Node.js",
  ],
  authors:[{name: "Rahil"}],
  openGraph: {
    title: "Rahil's Portfolio | Full-Stack Developer & Designer",
    description:
      "Showcasing MERN stack projects, creative UI/UX designs, and innovative web applications by Rahil.",
    url: "",
    siteName: "Nibras",
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased overflow-x-hidden selection:bg-blue-500/30">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
