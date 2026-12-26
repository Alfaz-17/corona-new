import Link from "next/link"
import { Metadata } from "next"
import { ArrowLeft, Search } from "lucide-react"

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description:
    "The requested marine spare part or page could not be found. Browse our marine automation, ODME, fire detection, and engine spare parts catalog.",
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center bg-background px-5 pt-36 pb-20">
      <div className="max-w-2xl w-full text-center">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-xs font-bold uppercase tracking-wider text-primary mb-5">
          Error 404 &middot; Page Not Found
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight mb-4">
          Part or Page Unavailable
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground mb-8 max-w-lg mx-auto leading-relaxed">
          This URL may have moved or been updated to a cleaner product slug. Search our live inventory by part number or browse by equipment system below.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-primary-light text-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
          >
            <Search className="w-4 h-4" />
            <span>Browse All Inventory</span>
          </Link>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-accent hover:bg-accent-dark text-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <span>Request Part by Number</span>
          </Link>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border-2 border-border bg-white hover:border-primary text-primary px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Homepage</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-border marine-shadow p-6 sm:p-8 text-left">
          <h2 className="text-sm font-extrabold text-primary mb-4">
            Popular Equipment &amp; Brand Hubs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-semibold text-primary">
            <Link href="/products/marine-automation" className="hover:text-accent transition-colors py-1">
              → Marine Automation &amp; PLCs
            </Link>
            <Link href="/products/odme-oil-discharge-monitoring" className="hover:text-accent transition-colors py-1">
              → ODME &amp; 15ppm Bilge Alarms
            </Link>
            <Link href="/products/fire-detection-spares" className="hover:text-accent transition-colors py-1">
              → Fire Detection &amp; Alarm Spares
            </Link>
            <Link href="/products/steering-gear-panels" className="hover:text-accent transition-colors py-1">
              → Steering Gear &amp; Rudder Panels
            </Link>
            <Link href="/products/automatic-voltage-regulators" className="hover:text-accent transition-colors py-1">
              → Marine Generator AVR Modules
            </Link>
            <Link href="/products/oil-purifier-controls" className="hover:text-accent transition-colors py-1">
              → Oil Purifier &amp; Separator Controls
            </Link>
            <Link href="/brands" className="hover:text-accent transition-colors py-1">
              → All Marine Manufacturers
            </Link>
            <Link href="/warranty-and-testing" className="hover:text-accent transition-colors py-1">
              → Testing, Condition &amp; Warranty
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
