import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pure Goat Dairy - Farm Fresh Goat Milk & Dairy Products',
  description: 'Premium goat milk, cheese, butter, and ghee from our hygienic farm. Pasteurized, safe, and quality-focused dairy products.',
  keywords: 'goat milk, dairy products, pasteurized milk, goat cheese, goat butter, ghee, farm fresh',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen pt-0">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

