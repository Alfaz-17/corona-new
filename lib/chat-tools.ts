import connectDB from "@/lib/db"
import { Brand, Category, Product } from "@/lib/models"
import { EDITORIAL_GUIDES } from "@/lib/editorial-guides"
import { KONGSBERG_FAMILY_HUBS } from "@/lib/kongsberg-presets"
import { ALL_SEO_CATEGORY_SLUGS, getCategorySeoProfile } from "@/lib/category-seo"
import { brandToSlug, getProductSlug } from "@/lib/utils"

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function normalizeCode(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "")
}

export interface CatalogMatchItem {
  title: string
  url: string
  brand: string
  modelNumber?: string
  partNumber?: string
  condition: string
  availability: string
  compatibleWith?: string
  summary?: string
  specifications?: Record<string, string>
  quoteUrl: string
}

export async function searchCatalogItems(query: string, limit = 6): Promise<CatalogMatchItem[]> {
  const cleanQuery = String(query || "").trim()
  if (!cleanQuery) return []

  await connectDB()

  const tokens = cleanQuery
    .split(/[\s,;/]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2)
    .slice(0, 6)

  const compact = normalizeCode(cleanQuery)
  const loosePattern =
    compact.length >= 4 ? compact.split("").map(escapeRegex).join("[-_\\s/.]*") : escapeRegex(cleanQuery)

  const searchClauses: Record<string, any>[] = [
    { title: { $regex: new RegExp(escapeRegex(cleanQuery), "i") } },
    { modelNumber: { $regex: new RegExp(loosePattern, "i") } },
    { mpn: { $regex: new RegExp(loosePattern, "i") } },
    { sku: { $regex: new RegExp(loosePattern, "i") } },
    { alternatePartNumbers: { $in: [new RegExp(loosePattern, "i")] } },
  ]

  for (const tok of tokens) {
    const rx = new RegExp(escapeRegex(tok), "i")
    searchClauses.push(
      { title: { $regex: rx } },
      { brandName: { $regex: rx } },
      { keywords: { $in: [rx] } },
      { summary: { $regex: rx } }
    )
  }

  const rawProducts = await Product.find({
    published: { $ne: false },
    $or: searchClauses,
  })
    .select(
      "title slug brandName modelNumber mpn sku condition availability summary compatibleWith specifications price alternatePartNumbers"
    )
    .populate("brand", "name")
    .limit(25)
    .lean()

  // Score by exact/prefix part-number and token relevance so the best part appears first
  const queryLower = cleanQuery.toLowerCase()
  const scored = (rawProducts as any[]).map((p) => {
    const title = String(p.title || "")
    const model = String(p.modelNumber || "")
    const mpn = String(p.mpn || p.sku || "")
    const hay = `${title} ${model} ${mpn} ${p.brandName || ""} ${p.summary || ""}`.toLowerCase()

    let score = 0
    if (compact && (normalizeCode(model) === compact || normalizeCode(mpn) === compact)) score += 100
    if (hay.includes(queryLower)) score += 40
    for (const tok of tokens) {
      const tl = tok.toLowerCase()
      if (model.toLowerCase().includes(tl) || mpn.toLowerCase().includes(tl)) score += 25
      else if (title.toLowerCase().includes(tl)) score += 15
      else if (hay.includes(tl)) score += 6
    }
    return { product: p, score }
  })

  scored.sort((a, b) => b.score - a.score)

  return scored.slice(0, limit).map(({ product: p }) => {
    const slug = getProductSlug(p)
    const brand = String(p.brandName || p.brand?.name || "Marine OEM").trim()
    const partNumber = String(p.mpn || p.sku || "").trim()
    const condition =
      p.condition === "new" ? "New" : p.condition === "unused" ? "Unused Surplus" : "Used"
    const availability = p.availability || "in-stock"

    const trimmedSpecs: Record<string, string> = {}
    if (p.specifications && typeof p.specifications === "object") {
      for (const [k, v] of Object.entries(p.specifications).slice(0, 8)) {
        if (v !== undefined && v !== null && String(v).trim()) {
          trimmedSpecs[k] = String(v).trim()
        }
      }
    }

    return {
      title: p.title,
      url: `/product/${slug}`,
      brand,
      ...(p.modelNumber ? { modelNumber: p.modelNumber } : {}),
      ...(partNumber ? { partNumber } : {}),
      condition,
      availability,
      ...(p.compatibleWith ? { compatibleWith: p.compatibleWith } : {}),
      ...(p.summary ? { summary: p.summary } : {}),
      ...(Object.keys(trimmedSpecs).length > 0 ? { specifications: trimmedSpecs } : {}),
      quoteUrl: `/product/${slug}`,
    }
  })
}

export async function lookupMarineHubsAndGuides(topic: string) {
  const cleanTopic = String(topic || "").trim().toLowerCase()
  const tokens = cleanTopic.split(/[\s,;/]+/).filter((t) => t.length >= 2)

  const scoreText = (haystack: string) => {
    const h = haystack.toLowerCase()
    let s = 0
    if (cleanTopic && h.includes(cleanTopic)) s += 20
    for (const t of tokens) {
      if (h.includes(t)) s += 5
    }
    return s
  }

  // Dedicated static & solution hubs
  const dedicatedHubs = [
    {
      title: "Engine Room Automation Solutions",
      url: "/engine-room-automation-solutions",
      summary:
        "Complete ECR & UMS automation spares hub covering distributed RCU/RIO buses, signal acquisition, RPM/exhaust alarms, AVRs, and machinery space fire panels.",
    },
    {
      title: "Marine Fire Alarm Panel Hub",
      url: "/marine-fire-alarm-panel",
      summary:
        "Model comparison and live stock for Consilium CS3000, NSAC-1, Salwico UTK-2/LPK-2/SPK-2, Nittan NSAC-1, Ravel RE-104, Safetec SDS-48, and Eltek AFC.04/05.",
    },
    {
      title: "Obsolete Marine Automation Spares Sourcing",
      url: "/obsolete-marine-automation-parts",
      summary: "Source discontinued ship electronics and legacy PLC/I/O cards from Alang Shipyard.",
    },
    {
      title: "All Marine Spare Parts Stock List",
      url: "/stock-list",
      summary: "Filterable table directory of active inventory by model, brand, and condition.",
    },
    ...Object.values(KONGSBERG_FAMILY_HUBS).map((hub) => ({
      title: hub.h1,
      url: `/${hub.slug}`,
      summary: `${hub.intro} Models: ${hub.modelsCovered.map((m) => `${m.model} (${m.partNumber}): ${m.role}`).join("; ")}`,
    })),
  ]

  const matchedHubs = dedicatedHubs
    .map((h) => ({ ...h, score: scoreText(`${h.title} ${h.summary} ${h.url}`) }))
    .filter((h) => h.score > 0 || !cleanTopic)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ title, url, summary }) => ({ title, url, summary }))

  // Categories
  let dbCategories: any[] = []
  let dbBrands: any[] = []
  try {
    await connectDB()
    ;[dbCategories, dbBrands] = await Promise.all([
      Category.find({}, "name slug description").lean(),
      Brand.find({}, "name slug description").lean(),
    ])
  } catch {
    // Static fallbacks below remain available
  }

  const categoryCandidates = new Map<string, { title: string; url: string; summary: string }>()
  for (const slug of ALL_SEO_CATEGORY_SLUGS) {
    const prof = getCategorySeoProfile(slug)
    categoryCandidates.set(prof.slug, {
      title: prof.name,
      url: `/products/${prof.slug}`,
      summary: `${prof.h1}: ${prof.keywords.slice(0, 5).join(", ")}`,
    })
  }
  for (const c of dbCategories) {
    const slug = String(c.slug || "").trim()
    if (slug && !categoryCandidates.has(slug)) {
      categoryCandidates.set(slug, {
        title: c.name,
        url: `/products/${slug}`,
        summary: c.description || `${c.name} marine spare parts`,
      })
    }
  }

  const matchedCategories = Array.from(categoryCandidates.values())
    .map((c) => ({ ...c, score: scoreText(`${c.title} ${c.summary} ${c.url}`) }))
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ title, url, summary }) => ({ title, url, summary }))

  const matchedBrands = dbBrands
    .map((b: any) => {
      const slug = b.slug || brandToSlug(b.name || "")
      return {
        title: b.name,
        url: `/brand/${slug}`,
        summary: b.description || `${b.name} marine spare parts`,
        score: scoreText(`${b.name} ${slug} ${b.description || ""}`),
      }
    })
    .filter((b) => b.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ title, url, summary }) => ({ title, url, summary }))

  const matchedGuides = EDITORIAL_GUIDES.map((g) => ({
    title: g.title,
    url: `/blog/${g.slug}`,
    excerpt: g.excerpt,
    score: scoreText(`${g.title} ${g.primaryKeyword} ${g.keywords.join(" ")} ${g.excerpt}`),
  }))
    .filter((g) => g.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ title, url, excerpt }) => ({ title, url, excerpt }))

  return {
    hubs: matchedHubs,
    categories: matchedCategories,
    brands: matchedBrands,
    guides: matchedGuides,
  }
}
