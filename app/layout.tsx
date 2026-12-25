import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://molecularos.com'),
  title: 'MolecularOS.com — Domain Name Offered for Acquisition',
  description:
    'MolecularOS.com is a .COM domain name offered for acquisition. Potential branding applications include molecular science, biotechnology, computational biology, and scientific software.',
  applicationName: 'MolecularOS.com',
  alternates: { canonical: '/' },
  category: 'Domain name for sale',
  openGraph: {
    type: 'website',
    url: 'https://molecularos.com/',
    siteName: 'MolecularOS.com',
    title: 'MolecularOS.com – The Operating System for Molecular Innovation',
    description:
      'A premium .COM domain offered for acquisition, with branding potential in biotechnology, molecular AI, computational biology and scientific software.',
    locale: 'en_US',
    images: [{ url: '/molecular-network.png', width: 1536, height: 1024, alt: 'Abstract molecular network visualization in electric blue against a deep navy background' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MolecularOS.com – Premium Domain for Sale',
    description:
      'A distinctive digital identity for the next generation of molecular science, biotechnology and computational discovery.',
    images: ['/molecular-network.png'],
  },
  robots: { index: true, follow: true },
  other: { contact: 'contact@molecularos.com' },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#07111c',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
