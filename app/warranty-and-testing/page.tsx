import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import { COMPANY_INFO, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Testing Process, Condition Grades & Warranty',
  description: 'How Corona Marine Parts inspects marine automation and ship spares, condition grades explained (new, reconditioned, used), and warranty & return terms.',
  keywords: [
    'marine spare parts testing process',
    'reconditioned vs used marine parts',
    'ship automation warranty policy',
    'Corona Marine Parts inspection',
  ],
  alternates: { canonical: '/warranty-and-testing' },
  openGraph: {
    title: 'Testing Process, Condition Grades & Warranty | Corona Marine Parts',
    description: 'How Corona Marine Parts inspects marine automation and ship spares, condition grades explained (new, reconditioned, used), and warranty & return terms.',
    url: `${SITE_URL}/warranty-and-testing`,
  },
  twitter: {
    card: 'summary',
    title: 'Testing Process, Condition Grades & Warranty | Corona Marine Parts',
    description: 'Condition grades, inspection steps, and written warranty terms for marine spares.',
  },
};

export default function WarrantyAndTestingPage() {
  return (
    <main className="min-h-screen pb-20 pt-36 bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Testing & Warranty', href: '/warranty-and-testing' }]} />
        <h1 className="text-3xl md:text-5xl font-bold text-primary uppercase tracking-tight mb-8">
          Testing, Condition Grades &amp; Warranty
        </h1>
        <div className="bg-white border border-border p-8 md:p-12 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider">1. Inspection &amp; Testing Process</h2>
          <p>
            Every spare part sourced from Alang Shipyard undergoes physical inspection at our Bhavnagar facility before listing and dispatch:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Verification of manufacturer, model, part number, and serial nameplate details.</li>
            <li>Visual check of connectors, PCB boards, housings, seals, and terminals for corrosion or physical damage.</li>
            <li>Cleaning, power-on / bench checks where applicable for control units and electronics, and pre-dispatch photo verification.</li>
          </ul>

          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">2. Condition Grades</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>New:</strong> Unused OEM or surplus equipment in original or unused condition.</li>
            <li><strong>Reconditioned:</strong> Salvaged or pre-owned marine equipment cleaned, inspected, and verified for operation.</li>
            <li><strong>Used:</strong> Removed directly from commercial vessels and sold as inspected, with exact condition shown in photos.</li>
          </ul>

          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">3. Warranty &amp; Returns Policy</h2>
          <p>
            Warranty and return eligibility vary by equipment type and condition grade (new, reconditioned, or used). Exact warranty
            duration and terms are stated in writing on your quotation before order confirmation. If an item arrives damaged in transit
            or does not match the quoted part number, contact our team within 48 hours of delivery with photos and invoice details.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link href="/products" className="inline-block px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors">
              Browse Inventory
            </Link>
            <Link href="/contact" className="inline-block px-6 py-3 border border-primary text-primary text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">
              Ask About a Part
            </Link>
          </div>
          <p className="text-xs pt-4 border-t border-border">
            {COMPANY_INFO.name} · {COMPANY_INFO.fullAddress} · {COMPANY_INFO.phoneDisplay}
          </p>
        </div>
      </div>
    </main>
  );
}
