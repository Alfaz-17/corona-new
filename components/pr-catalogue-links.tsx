import Link from 'next/link'

export default function PrCatalogueLinks() {
  return (
    <section className="rounded-xl border border-border bg-white p-5 sm:p-6 text-primary space-y-3">
      <h2 className="text-lg font-extrabold">PR electronics catalogue</h2>
      <p className="text-sm text-muted-foreground">
        Browse the 25-page photo catalogue to identify a module, then confirm its full model code before ordering.
      </p>
      <div className="flex flex-wrap gap-3 text-sm font-semibold">
        <a href="/pr-electronics-catalogue.pdf" target="_blank" rel="noopener" className="text-primary underline">
          View catalogue PDF
        </a>
        <Link href="/blog/pr-electronics-marine-module-catalogue-guide" className="text-primary underline">
          Find a model in the catalogue
        </Link>
        <Link href="/products/pr-electronics" className="text-primary underline">
          Browse PR products
        </Link>
      </div>
    </section>
  )
}
