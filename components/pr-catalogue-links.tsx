import Link from 'next/link'
import { BookOpen, FileText, LayoutGrid, ExternalLink } from 'lucide-react'

export default function PrCatalogueLinks() {
  return (
    <section aria-label="PR electronics catalogue resources" className="rounded-2xl border border-primary/20 bg-gradient-to-r from-white to-primary/5 p-4 sm:p-5 text-primary shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold leading-tight">PR electronics catalogue</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Browse 25 pages of module photos to identify your model.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-sm font-semibold">
          <a href="/pr-electronics-catalogue.pdf" target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-white transition-colors hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2">
            <FileText className="h-4 w-4" aria-hidden="true" />
            View catalogue PDF
            <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </a>
          <Link href="/blog/pr-electronics-marine-module-catalogue-guide"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-primary/20 bg-white px-3.5 py-2 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Find a model
          </Link>
          <Link href="/products/pr-electronics"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-primary/20 bg-white px-3.5 py-2 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2">
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            Browse PR products
          </Link>
        </div>
      </div>
    </section>
  )
}
