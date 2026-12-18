import React from "react"
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"
import { FloatingWhatsappButton } from "@/components/common/floating-whatsapp-button"
import { AuthProvider } from "@/components/contexts/auth-context"
import StructuredData from "@/components/seo/structured-data"
import { AiChatWidget } from "@/components/chat/ai-chat-widget"
import { getCategories } from "@/lib/catalog-data"
import { SITE_URL } from "@/lib/site-config"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: '--font-dm-sans',
  weight: ['400', '500', '700'],
  display: 'swap'
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair',
  weight: ['400', '700'],
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Marine Automation Spare Parts Supplier, Alang | Corona Marine',
    template: '%s | Corona Marine Parts'
  },
  description: 'Reconditioned and new marine automation, electronics and ship spare parts from Alang, India. Tested, warranty-backed, worldwide shipping. Request a quote.',
  keywords: [
    'Corona Marine Parts',
    'marine automation spare parts',
    'ship spare parts Alang',
    'reconditioned marine electronics India',
    'marine PLC and I/O modules',
    'obsolete marine automation spares',
    'ship machinery spares exporter Bhavnagar',
  ],
  authors: [{ name: 'Corona Marine Parts' }],
  creator: 'Corona Marine Parts',
  publisher: 'Corona Marine Parts',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Corona Marine Parts',
    title: 'Marine Automation Spare Parts Supplier, Alang | Corona Marine',
    description: 'Reconditioned and new marine automation, electronics and ship spare parts from Alang, India. Worldwide shipping available.',
    images: [
      {
        url: '/hero-desktop.png',
        width: 1920,
        height: 800,
        alt: 'Corona Marine Parts - Marine Automation & Ship Spare Parts Supplier from Alang, India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corona Marine Parts | Marine Spare Parts',
    description: 'Marine automation, ship electronics, and spare parts sourced from Alang, India with worldwide shipping.',
    images: ['/hero-desktop.png'],
    creator: '@coronamarine',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: [
      { url: '/logo.png' },
    ],
  },
  verification: {
    google: 'xRtr26Gua2UzdG2C5sUomRplFcKxgCZC1qMW-yKnWmE',
  },
}

export const viewport: Viewport = {
  themeColor: '#0E2A47',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const categories = await getCategories();

  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${playfairDisplay.variable} font-sans antialiased bg-background text-foreground`}>
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(gaMeasurementId)});
              `}
            </Script>
          </>
        )}
        <StructuredData />
        <AuthProvider>
          <Header />
          <div className="flex flex-col min-h-screen">
            {children}
          </div>
          <Footer initialCategories={categories} />
          <FloatingWhatsappButton />
          <AiChatWidget />
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
