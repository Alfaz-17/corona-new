import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import { COMPANY_INFO, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Shipping & Worldwide Export',
  description: 'Worldwide export, air courier, freight logistics, and export documentation for marine spare parts from Alang and Bhavnagar, India.',
  keywords: [
    'marine spare parts worldwide shipping',
    'Alang ship spares export documentation',
    'air courier marine automation parts India',
    'international ship spares freight Bhavnagar',
  ],
  alternates: { canonical: '/shipping-and-export' },
  openGraph: {
    title: 'Shipping & Worldwide Export | Corona Marine Parts',
    description: 'Worldwide export, air courier, freight logistics, and export documentation for marine spare parts from Alang and Bhavnagar, India.',
    url: `${SITE_URL}/shipping-and-export`,
  },
  twitter: {
    card: 'summary',
    title: 'Shipping & Worldwide Export | Corona Marine Parts',
    description: 'International courier, air/sea freight, and export paperwork from Bhavnagar, India.',
  },
};

export default function ShippingAndExportPage() {
  return (
    <main className="min-h-screen pb-20 pt-36 bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Shipping & Export', href: '/shipping-and-export' }]} />
        <h1 className="text-3xl md:text-5xl font-bold text-primary uppercase tracking-tight mb-8">
          Shipping &amp; Worldwide Export
        </h1>
        <div className="bg-white border border-border p-8 md:p-12 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            <strong>{COMPANY_INFO.name}</strong> dispatches marine spare parts from our warehouse in Bhavnagar (serving Alang Shipyard,
            Gujarat, India) to ship owners, repair yards, and vessel agents across India and international ports.
          </p>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">Dispatch &amp; Packaging</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Electronic PCBs, PLC modules, and sensors are packed with anti-static and shock-absorbing protection.</li>
            <li>Heavy machinery and mechanical components are crated or palletized according to weight and transit method.</li>
            <li>Pre-dispatch photos of the unit, nameplate, and packed parcel are shared with the buyer before handover.</li>
          </ul>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">Shipping Methods &amp; Export Documents</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Urgent air courier shipments via international carriers for critical vessel spares.</li>
            <li>Air freight and sea freight options for heavier machinery and bulk spares.</li>
            <li>Standard export paperwork including commercial invoice, packing list, and shipping/airway bill.</li>
          </ul>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">Request a Freight Quote</h2>
          <p>
            Share your required part number and destination port or city with{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} className="text-primary font-bold underline">
              {COMPANY_INFO.email}
            </a>{' '}
            or call {COMPANY_INFO.phoneDisplay}.
          </p>
          <div className="pt-4">
            <Link href="/contact" className="inline-block px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors">
              Request Shipping Quote
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
