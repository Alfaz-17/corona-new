import React from "react"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import { SITE_URL } from "@/lib/site-config"

type BreadcrumbItem = {
  label: string
  href: string
}

type BreadcrumbsProps = {
  items: BreadcrumbItem[]
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const allItems = [{ label: "Home", href: "/" }, ...items]

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: allItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${SITE_URL}${item.href}`,
    })),
  }

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ol className="flex flex-wrap items-center gap-y-1 text-xs sm:text-sm font-medium text-muted-foreground min-w-0">
        {allItems.map((item, index) => (
          <li key={item.href} className="flex items-center min-w-0">
            {index > 0 && (
              <ChevronRight className="w-3.5 h-3.5 mx-1 sm:mx-1.5 text-muted-foreground/50 shrink-0" />
            )}
            {index === allItems.length - 1 ? (
              <span
                className="text-primary font-semibold truncate max-w-[220px] sm:max-w-[420px] md:max-w-none"
                aria-current="page"
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="hover:text-primary transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                {index === 0 && <Home className="w-3.5 h-3.5 shrink-0" />}
                <span>{item.label}</span>
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
