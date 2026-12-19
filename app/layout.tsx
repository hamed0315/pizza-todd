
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
  title: {
    default: 'پیتزا سوخاری پاز | منوی دیجیتال',
    template: '%s | پیتزا سوخاری پاز',
  },
  description: 'منوی دیجیتال پیتزا سوخاری پاز؛ پیتزا، برگر، سوخاری و ساندویچ با سفارش آنلاین. خمیر تازه هر روز، پنیر واقعی و سوخاری کرانچی.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'پیتزا سوخاری پاز | منوی دیجیتال',
    description: 'منوی دیجیتال پیتزا سوخاری پاز؛ پیتزا، برگر، سوخاری و ساندویچ با سفارش آنلاین.',
    url: 'https://pizza-paz.ir/',
    siteName: 'پیتزا سوخاری پاز',
    locale: 'fa_IR',
    type: 'website',
    images: [{ url: '/images/chef-hero.png', width: 1200, height: 630, alt: 'پیتزا سوخاری پاز' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'پیتزا سوخاری پاز | منوی دیجیتال',
    description: 'پیتزا، برگر، سوخاری و ساندویچ با سفارش آنلاین.',
    images: ['/images/chef-hero.png'],
  },
  robots: { index: true, follow: true },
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
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "پیتزا سوخاری پاز",
              url: "https://pizza-paz.ir/",
              image: "https://pizza-paz.ir/images/chef-hero.png",
              servesCuisine: ["Pizza", "Fast Food", "Fried Chicken"],
              priceRange: "$$",
              telephone: "+989134927300",
              address: {
                "@type": "PostalAddress",
                streetAddress: "خیابان اصلی گوهردشت، ۱۲ شرقی، جنب خشک‌شویی",
                addressLocality: "کرج",
                addressRegion: "البرز",
                addressCountry: "IR",
              },
              openingHoursSpecification: [{
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
                opens: "11:00",
                closes: "23:59"
              }],
              hasMenu: "https://pizza-paz.ir/menu/"
            }),
          }}
        />
        {children}
      </body>
    </html>
  )
}
