import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import { COMPANY_INFO, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: {
    absolute: '24-Hour Dispatch & Every-Port Shipping | Corona Marine',
  },
  description: '24-hour dispatch for stocked marine spare parts with worldwide courier and freight shipping to every major port from Alang and Bhavnagar, India.',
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
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">Dispatch within 24 Hours &amp; Protective Packaging</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>24-Hour Dispatch:</strong> In-stock marine spares are packed, documented, and dispatched within 24 hours of order and payment confirmation.</li>
            <li>Electronic PCBs, PLC modules, and sensors are sealed in anti-static ESD and shock-absorbing protective packing.</li>
            <li>Heavy machinery and mechanical components are crated or palletized according to weight and transit method.</li>
            <li>Pre-dispatch photos of the unit, nameplate, and packed parcel are shared with the buyer before courier handover.</li>
          </ul>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">Shipping Methods &amp; Export Documents</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Express international air courier (DHL, FedEx, Aramex, Air Freight) for urgent vessel-down spares.</li>
            <li>Air freight and sea freight options for heavier machinery and bulk vessel spares.</li>
            <li>Complete export paperwork including commercial invoice, packing list, and shipping/airway bill.</li>
          </ul>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">Delivery Destinations — Every Major Port Worldwide</h2>
          <p>
            Corona Marine Parts coordinates rapid port-to-port and door-to-agent marine automation deliveries across every major domestic Indian port—including
            Mumbai, Nhava Sheva, Mundra, Kandla, Pipavav, Hazira, Kochi, Chennai, Visakhapatnam, Paradip, and Haldia—and every international maritime hub worldwide,
            including Singapore, Dubai (Jebel Ali), Fujairah, Port Klang, Busan, Shanghai, Hong Kong, Tokyo, Rotterdam, Antwerp, Hamburg, Piraeus, Istanbul/Tuzla, Suez, Cape Town, Panama, and Houston.
          </p>
          <p>
            Whether delivering straight to a ship repair dry-dock, port chandler, vessel agent, or fleet warehouse, we quote 24-hour dispatch lead times and freight options upfront before confirmation.
          </p>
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
