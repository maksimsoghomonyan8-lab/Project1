import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AuthProvider } from '@/lib/auth-context'
import { ServicesProvider } from '@/lib/services-context'
import Navbar from '@/components/navbar'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
})
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
})

export const metadata: Metadata = {
  title: 'ProMarket — Маркетплейс услуг',
  description: 'Найдите лучших специалистов по дизайну, IT и ремонту. Простой и удобный маркетплейс профессиональных услуг.',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="font-sans antialiased min-h-screen bg-background">
        <AuthProvider>
          <ServicesProvider>
            <Navbar />
            {children}
          </ServicesProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
