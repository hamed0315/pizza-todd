
import type { Metadata, Viewport } from 'next'
import { Vazirmatn, Lalezar } from 'next/font/google'
import './globals.css'

const vazir = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '700', '800', '900'],
  variable: '--font-vazir',
  display: 'swap',
})

const lalezar = Lalezar({
  subsets: ['arabic'],
  weight: '400',
  variable: '--font-lalezar',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://pizza-paz.ir'),
  title: 'پیتزا سوخاری پاز | منوی دیجیتال',
  description: 'منوی دیجیتال پیتزا سوخاری پاز؛ پیتزا، برگر، سوخاری و ساندویچ با سفارش آنلاین.',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`dark ${vazir.variable} ${lalezar.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-zinc-950 font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  )
}
