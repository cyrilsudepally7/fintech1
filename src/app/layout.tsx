import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

// Using system fonts as fallback since Google Fonts may not be accessible during build
// To use IBM Plex fonts: npm run dev will load them, or host the fonts locally

export const metadata: Metadata = {
  title: {
    default: 'FinTech at UTD | University of Texas at Dallas',
    template: '%s | FinTech at UTD',
  },
  description: 'UT Dallas FinTech is a student-led organization dedicated to helping students gain practical experience at the intersection of finance and technology.',
  keywords: ['fintech', 'UTD', 'UT Dallas', 'finance', 'technology', 'student organization', 'university'],
  authors: [{ name: 'UTD FinTech' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://utdfintech.org',
    siteName: 'FinTech at UTD',
    title: 'FinTech at UTD | University of Texas at Dallas',
    description: 'UT Dallas FinTech is a student-led organization dedicated to helping students gain practical experience at the intersection of finance and technology.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FinTech at UTD',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FinTech at UTD',
    description: 'UT Dallas FinTech is a student-led organization dedicated to helping students gain practical experience at the intersection of finance and technology.',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Load IBM Plex fonts from CDN */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet"
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
