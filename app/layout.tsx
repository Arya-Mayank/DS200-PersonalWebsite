import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mayank Arya - Systems and AI Researcher',
  description: 'Systems and AI Researcher focused on Edge & Cloud ML, Compound AI Scheduling, and Distributed Deep Learning. Exploring efficient deployment of large-scale AI workloads on heterogeneous edge platforms.',
  keywords: ['AI Research', 'Edge Computing', 'Machine Learning', 'Computer Science', 'Distributed Systems'],
  authors: [{ name: 'Mayank Arya' }],
  creator: 'Mayank Arya',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aryamayank.github.io/PersonalWebsite',
    title: 'Mayank Arya - Systems and AI Researcher',
    description: 'Systems and AI Researcher focused on Edge & Cloud ML, Compound AI Scheduling, and Distributed Deep Learning.',
    siteName: 'Mayank Arya Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mayank Arya - Systems and AI Researcher',
    description: 'Systems and AI Researcher focused on Edge & Cloud ML, Compound AI Scheduling, and Distributed Deep Learning.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Navbar />
            <main className="pt-16">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
