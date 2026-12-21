import Link from 'next/link'
import { Metadata } from 'next'
import { ArrowLeft, Search } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description:
    'The requested marine spare part or page could not be found. Browse our marine automation, ODME, fire detection, and engine spare parts catalog.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <main className="min-h-[75vh] flex items-center justify-center bg-background px-6 pt-36 pb-20">
      <div className="max-w-2xl w-full text-center">
        <div className="inline-flex items-center px-4 py-1.5 bg-accent/10 border border-accent/30 text-[10px] font-bold uppercase tracking-[0.25em] text-accent mb-6">
          Error 404 &middot; Page Not Found
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-primary uppercase tracking-tight mb-4">
          Part or Page Unavailable
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground mb-8 max-w-lg mx-auto leading-relaxed">
          This URL may have moved or been updated to a cleaner product slug. Search our live inventory
          by part number or browse by equipment system below.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-accent text-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Browse All Inventory</span>
          </Link>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent hover:bg-primary text-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors"
          >
            <span>Request Part by Number</span>
          </Link>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border bg-white hover:border-primary text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Homepage</span>
          </Link>
        </div>

        <div className="bg-white border border-border p-6 sm:p-8 text-left">
          <h2 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">
            Popular Equipment &amp; Brand Hubs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-primary">
            <Link href="/products/marine-automation" className="hover:text-accent transition-colors py-1">
              &rarr; Marine Automation &amp; PLCs
            </Link>
            <Link href="/products/odme-oil-discharge-monitoring" className="hover:text-accent transition-colors py-1">
              &rarr; ODME &amp; 15ppm Bilge Alarms
            </Link>
            <Link href="/products/fire-detection-spares" className="hover:text-accent transition-colors py-1">
              &rarr; Fire Detection &amp; Alarm Spares
            </Link>
            <Link href="/products/steering-gear-panels" className="hover:text-accent transition-colors py-1">
              &rarr; Steering Gear &amp; Rudder Panels
            </Link>
            <Link href="/products/automatic-voltage-regulators" className="hover:text-accent transition-colors py-1">
              &rarr; Marine Generator AVR Modules
            </Link>
            <Link href="/products/oil-purifier-controls" className="hover:text-accent transition-colors py-1">
              &rarr; Oil Purifier &amp; Separator Controls
            </Link>
            <Link href="/brands" className="hover:text-accent transition-colors py-1">
              &rarr; All Marine Manufacturers
            </Link>
            <Link href="/warranty-and-testing" className="hover:text-accent transition-colors py-1">
              &rarr; Testing, Condition &amp; Warranty
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
