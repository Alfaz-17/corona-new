import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import { COMPANY_INFO, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms and conditions for enquiries, quotations, part verification, and supply from Corona Marine Parts.',
  keywords: ['Corona Marine Parts terms of service', 'marine spare parts supply terms'],
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms of Service | Corona Marine Parts',
    description: 'Terms and conditions for enquiries, quotations, part verification, and supply from Corona Marine Parts.',
    url: `${SITE_URL}/terms`,
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen pb-20 pt-36 bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Terms of Service', href: '/terms' }]} />
        <h1 className="text-3xl md:text-5xl font-bold text-primary uppercase tracking-tight mb-8">
          Terms of Service
        </h1>
        <div className="bg-white border border-border p-8 md:p-12 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            These terms apply to enquiries, quotations, and orders placed through <strong>{COMPANY_INFO.name}</strong>.
          </p>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">1. Quotations &amp; Availability</h2>
          <p>
            Product listings represent stocked or sourceable marine automation, electronic, and mechanical spares. Because inventory
            includes salvaged and reconditioned vessel units, availability, exact condition grade (new, reconditioned, or used),
            pricing, and lead time are confirmed in writing via formal quotation.
          </p>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">2. Part-Number &amp; Compatibility Verification</h2>
          <p>
            Buyers are advised to share full manufacturer name, model, part number, and nameplate photos so compatibility can be checked
            prior to dispatch.
          </p>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">3. 30-Day Return, 24-Hour Dispatch &amp; Shipping</h2>
          <p>
            In-stock items qualify for dispatch within 24 hours of order confirmation to major Indian and international ports worldwide, and carry a 30-day return policy (subject to original tamper-evident seals and inspection terms). Specific warranty coverage and export Incoterms are stated on each formal quotation and commercial invoice.
            See our{' '}
            <Link href="/warranty-and-testing" className="text-primary font-bold underline">
              30-Day Return &amp; Testing Policy
            </Link>{' '}
            and{' '}
            <Link href="/shipping-and-export" className="text-primary font-bold underline">
              24-Hour Dispatch &amp; Every-Port Shipping
            </Link>{' '}
            pages for full details.
          </p>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">4. Jurisdiction &amp; Contact</h2>
          <p>
            {COMPANY_INFO.name} operates from {COMPANY_INFO.fullAddress}. Questions can be sent to{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} className="text-primary font-bold underline">
              {COMPANY_INFO.email}
            </a>.
          </p>
        </div>
      </div>
    </main>
  );
}
