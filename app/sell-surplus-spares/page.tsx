import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import FaqStructuredData from '@/components/seo/faq-schema';
import { FaqSection } from '@/components/boty/faq-section';
import { COMPANY_INFO, SITE_URL } from '@/lib/site-config';
import SellSurplusForm from './sell-surplus-form';

export const metadata: Metadata = {
  title: {
    absolute: 'Sell Surplus Marine Automation & Ship Spares | Corona Marine Parts',
  },
  description:
    'Sell surplus marine automation modules, PLCs, vessel bridge electronics, and excess shipowner spare parts directly to Corona Marine Parts in Bhavnagar / Alang, India.',
  keywords: [
    'sell surplus marine spares',
    'buyback marine automation parts India',
    'sell unused ship spare parts Alang',
    'surplus Kongsberg ABB Siemens marine buyer',
    'Corona Marine Parts buy surplus',
  ],
  alternates: {
    canonical: '/sell-surplus-spares',
  },
  openGraph: {
    title: 'Sell Surplus Marine Automation & Ship Spares | Corona Marine Parts',
    description:
      'Turn excess marine electronics, PLC modules, and removed ship automation equipment into working capital with fast evaluation.',
    url: `${SITE_URL}/sell-surplus-spares`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sell Surplus Marine Spares | Corona Marine Parts',
    description:
      'Send part numbers and unit label photos to sell excess marine automation and vessel spares.',
  },
};

const BUYBACK_FAQS = [
  {
    question: 'What types of surplus marine spares does Corona Marine Parts buy?',
    answer:
      'We evaluate surplus marine automation modules, PLC/I/O cards, remote controller units (such as Kongsberg RCU/RIO, ABB, Siemens, and Woodward), engine room alarm panels, fire detection repeaters, bridge displays, sensors, and unused OEM vessel spares.',
  },
  {
    question: 'Do you buy both single units and complete warehouse or vessel lots?',
    answer:
      'Yes. We review single high-value control units as well as multi-item excess stock lists from shipowners, technical managers, dry-dock workshops, and ship recycling suppliers.',
  },
  {
    question: 'What details help speed up your valuation?',
    answer:
      'Share exact part numbers, hardware revisions, condition grade (new unused vs removed working), quantities, and clear photos showing the front housing and manufacturer nameplate.',
  },
];

const CATEGORIES_WE_BUY = [
  {
    title: 'Marine Automation & I/O Modules',
    items: 'Kongsberg RCU502 / RMP420 / RDIOR420, ABB Advant, Siemens Simatic, Autronica, Lyngso Marine',
  },
  {
    title: 'Engine Control & Governors',
    items: 'Woodward 2301D / ProAct, Norcontrol / Hyundai SAU-8810, oil mist detectors, ODME units',
  },
  {
    title: 'Fire, Gas & Bridge Electronics',
    items: 'Consilium Salwico, Eltek repeaters, Furuno, JRC radar magnetrons & displays, Panasia alarms',
  },
  {
    title: 'Industrial Controls & Barriers',
    items: 'MTL intrinsic safety barriers, Honeywell controllers, Rosemount transmitters, marine displays',
  },
];

export default function SellSurplusSparesPage() {
  return (
    <main className="min-h-screen pb-20 pt-36 bg-background">
      <FaqStructuredData faqs={BUYBACK_FAQS} />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: 'Sell Surplus Spares', href: '/sell-surplus-spares' }]} />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent block mb-3">
            Direct Procurement · Alang &amp; Worldwide
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-primary uppercase tracking-tight">
            Sell Surplus Marine Automation &amp; Ship Spares
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-3xl mt-4 leading-relaxed">
            Have excess vessel inventory after dry-dock, fleet retrofit, or workshop clearance? Corona Marine Parts purchases unused surplus and clean removed marine electronics directly from shipowners, repair contractors, and marine stockists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES_WE_BUY.map((cat) => (
            <div key={cat.title} className="bg-white border border-border p-6 space-y-2">
              <h2 className="text-sm font-bold text-primary uppercase tracking-wider">
                {cat.title}
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">{cat.items}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <SellSurplusForm />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-border p-7 space-y-4">
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest">
                Direct Buying Desk
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Prefer sending an Excel stock list or WhatsApp photos? Reach our purchasing desk directly:
              </p>
              <ul className="space-y-2 text-xs text-primary">
                <li>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-accent hover:underline">
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li>
                  <strong>Phone / WhatsApp:</strong>{' '}
                  <a href="tel:+919376502550" className="text-accent hover:underline">
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="text-muted-foreground pt-1 leading-relaxed">
                  <strong>Warehouse:</strong> {COMPANY_INFO.fullAddress}
                </li>
              </ul>
            </div>

            <div className="bg-white border border-border p-7 space-y-3">
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest">
                Quick Links
              </h2>
              <div className="flex flex-col gap-2 text-xs">
                <Link href="/stock-list" className="text-accent font-bold hover:underline">
                  View Current Stock List →
                </Link>
                <Link href="/brands" className="text-primary hover:text-accent">
                  Brands We Trade →
                </Link>
                <Link href="/contact" className="text-primary hover:text-accent">
                  Buy Spare Parts / Request Quote →
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <FaqSection faqs={BUYBACK_FAQS} compact heading="Selling Surplus Marine Stock — FAQs" />
      </div>
    </main>
  );
}
