import { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import ProductDetailContent from './product-detail-content'
import ProductStructuredData from '@/components/seo/product-structured-data'
import { getProductBySlugOrId, getProducts } from '@/lib/catalog-data'
import { SITE_URL } from '@/lib/site-config'

export const revalidate = 3600

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  try {
    const product = await getProductBySlugOrId(slug)

    if (!product) {
      const readableTitle = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
      return {
        title: `${readableTitle} | Marine Spare Parts`,
        description: `${readableTitle} marine spare parts from Alang, India with worldwide shipping. Contact Corona Marine Parts to request availability and a quote.`,
      }
    }

    const canonicalSlug = product.slug || slug
    const brandName = product.brandName || (product.brand?.name) || ''
    const categoryName = product.category?.name || 'Marine Equipment'
    const conditionLabel =
      product.condition === 'new'
        ? 'New'
        : product.condition === 'used'
          ? 'Used'
          : 'Reconditioned'

    const baseTitle = product.metaTitle?.trim()
      ? product.metaTitle.trim()
      : `${product.title}${brandName && !product.title.toLowerCase().includes(brandName.toLowerCase()) ? ` (${brandName})` : ''} – ${conditionLabel}`

    const title = baseTitle.toLowerCase().includes('corona marine')
      ? { absolute: baseTitle }
      : baseTitle

    const description = product.metaDescription?.trim() || (product.description
      ? (product.description.length > 155
          ? product.description.substring(0, 152) + "..."
          : product.description)
      : `${product.title}${brandName ? ` by ${brandName}` : ''}, ${conditionLabel.toLowerCase()}. Inspected before dispatch with worldwide shipping from Alang, India. Request a quote.`)

    const ogImage = product.image
      ? (product.image.startsWith('http') ? product.image : `${SITE_URL}${product.image}`)
      : `${SITE_URL}/hero-desktop.png`

    return {
      title,
      description,
      alternates: {
        canonical: `${SITE_URL}/product/${canonicalSlug}`,
      },
      openGraph: {
        title: baseTitle.toLowerCase().includes('corona marine') ? baseTitle : `${baseTitle} | Corona Marine Parts`,
        description,
        images: [{
          url: ogImage,
          width: 1200,
          height: 630,
          alt: product.imageAlt?.trim() || `${product.title} - ${categoryName} | Corona Marine Parts`,
        }],
        url: `${SITE_URL}/product/${canonicalSlug}`,
        type: 'article',
        siteName: 'Corona Marine Parts',
      },
      twitter: {
        card: 'summary_large_image',
        title: baseTitle.toLowerCase().includes('corona marine') ? baseTitle : `${baseTitle} | Corona Marine Parts`,
        description,
        images: [ogImage],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    }
  } catch (error) {
    const readableTitle = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    return {
      title: `${readableTitle} | Marine Spare Parts`,
      description: `${readableTitle} marine spare parts from Alang, India. Worldwide shipping available.`,
    }
  }
}

export async function generateStaticParams() {
  try {
    const products = await getProducts()
    return products.map((product: any) => ({
      slug: (product.slug || product._id.toString()) as string,
    }))
  } catch (error) {
    return []
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlugOrId(slug);

  if (product && product.slug && slug === product._id?.toString() && slug !== product.slug) {
    permanentRedirect(`/product/${product.slug}`);
  }

  let relatedProducts: any[] = [];
  if (product?.category?._id) {
    const sameCategory = await getProducts({ categoryId: product.category._id, limit: 8 });
    relatedProducts = sameCategory.filter((p: any) => p._id !== product._id).slice(0, 4);
  }

  const canonicalSlug = product?.slug || slug;

  return (
    <>
      {product && <ProductStructuredData product={product} slug={canonicalSlug} />}
      <ProductDetailContent
        slug={canonicalSlug}
        initialProduct={product}
        initialRelatedProducts={relatedProducts}
      />
    </>
  );
}
