import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Aayam Arts - 3D Visualization & Architectural Services',
  description: 'Transform your architectural vision into reality with our 3D walkthrough, blueprints, building elevations, VR demos, and 3D printing services.',
  keywords: '3D walkthrough, 3D blueprint, building elevation, VR demo, 3D prints, architectural visualization',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
