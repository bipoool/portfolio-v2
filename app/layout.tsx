import './globals.css'

import type { Metadata } from 'next'
import { Space_Mono } from 'next/font/google'

import { Background } from '@/components/background'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Preloader } from '@/components/preloader'
import { ScrollToTop } from '@/components/scroll-to-top'

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
})

export const metadata: Metadata = {
  title: 'Vipul Gupta',
  description:
    'Software Engineer, entrepreneur, open source contributor & traveller. Projects, open source work, papers, books and resume.',
  icons: {
    icon: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en' className={spaceMono.variable}>
      <body className='font-mono antialiased overflow-x-hidden'>
        <Background />
        <ScrollToTop />
        <Preloader />
        <div className='relative z-20 flex min-h-screen flex-col'>
          <Navbar />
          <main className='flex-1'>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
