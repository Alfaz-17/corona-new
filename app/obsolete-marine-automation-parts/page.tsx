import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import FaqStructuredData from '@/components/seo/faq-schema';
import { FaqSection } from '@/components/boty/faq-section';
import { COMPANY_INFO, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: {
    absolute: 'Obsolete Marine Automation Parts Sourcing | Corona Marine Parts',
  },
  description:
    'Source obsolete marine automation parts, discontinued PLC cards, I/O modules, and hard-to-find ship electronics from Alang, India. Send your part number and nameplate photo.',
  keywords: [
    'obsolete marine automation parts',
    'hard to find ship spares',
    'discontinued marine electronics India',
    'Alang ship spares sourcing',
    'obsolete Kongsberg ABB Siemens ship parts',
  ],
  alternates: {
    canonical: '/obsolete-marine-automation-parts',
  },
  openGraph: {
    title: 'Obsolete Marine Automation Parts Sourcing | Corona Marine Parts',
    description:
      'Sourcing discontinued ship automation modules, bridge electronics, alarm panels, and marine PCB boards from Alang, Bhavnagar, India.',
    url: `${SITE_URL}/obsolete-marine-automation-parts`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Obsolete Marine Automation Parts | Corona Marine Parts',
    description:
      'Send your nameplate photo or part number to source obsolete shipboard automation spares.',
  },
};

const SOURCING_FAQS = [
  {
    question: 'What details should I send to source an obsolete marine automation part?',
    answer:
      'Share the maker name, model, exact printed part number (with dashes/suffixes), hardware revision, and clear photos showing the unit nameplate and rear connectors.',
  },
  {
    question: 'Can you help if an OEM part number has been discontinued or superseded?',
    answer:
      'Yes. We check our Bhavnagar warehouse stock and Alang yard sourcing network for identical part numbers and revisions before checking vetted alternates.',
  },
  {
    question: 'What condition are discontinued marine spares supplied in?',
    answer:
      'Depending on unit availability, spares are offered in unused surplus, reconditioned, or inspected used condition—clearly stated with photos on your written quote.',
  },
];

const OBSOLETE_FAMILIES = [
  { system: 'Kongsberg / Norcontrol', examples: 'RCU502, RMP420, RDIOR420, RTB420, RHUB200-5, RSER200-4, SAU-8810', href: '/brand/kongsberg' },
  { system: 'Fire & Gas Detection', examples: 'Consilium Salwico CS3000 / NSAC1, SPK2, UTK2, Eltek AFC04/05', href: '/products/fire-detection-spares' },
  { system: 'Engine Control & Governors', examples: 'Woodward 2301D, IMO alarm panels, Hyundai alarm indication panels', href: '/products/engine-alarms' },
  { system: 'PLC, Drives & Barriers', examples: 'Siemens SIMATIC S5/S7, ABB Advant boards, MTL intrinsic safety barriers', href: '/products/plc-and-io-modules' },
  { system: 'Tank Level & ODME Monitors', examples: 'Panasia PA1300 / AU2032, Musasino MEW-113, VAF OILCON, CleanTrack 1000', href: '/products/odme-oil-discharge-monitoring' },
  { system: 'Marine PCBs & Displays', examples: 'Bridge monitors, amplifier PCBs, steering flat dual pump panels', href: '/products/pcb-cards' },
];

export default function ObsoleteMarineAutomationPage() {
  return (
    <main className="min-h-screen pb-20 pt-36 bg-background">
      <FaqStructuredData faqs={SOURCING_FAQS} />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 space-y-12">
        <div className="bg-white border border-border p-8 md:p-12 space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Services', href: '/services' },
              { label: 'Obsolete Spares Sourcing', href: '/obsolete-marine-automation-parts' },
            ]}
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent block">
            Alang Yard Sourcing · Worldwide Dispatch
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-primary uppercase tracking-tight">
            Obsolete Marine Automation Parts Sourcing
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-4xl leading-relaxed">
            Corona Marine Parts sources obsolete and discontinued marine automation modules, I/O cards, alarm panels, and bridge electronics directly from Alang Shipyard and surplus vessel inventories. Send us the maker, exact part number, revision, and a nameplate photo so our team can check stock and share real unit photos with written condition terms.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/contact"
              className="px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
            >
              Send Part Number &amp; Label Photo
            </Link>
            <Link
              href="/stock-list"
              className="px-6 py-3 border border-border text-primary text-xs font-bold uppercase tracking-widest hover:border-accent transition-colors"
            >
              Browse Current Stock List
            </Link>
          </div>
        </div>

        {/* Reference Table of Obsolete Families */}
        <section className="bg-white border border-border p-8 space-y-6">
          <h2 className="text-xl font-bold text-primary uppercase tracking-wider">
            Discontinued Systems &amp; Spares We Frequently Source
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border bg-muted/20 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  <th className="py-3 px-4">Automation Family / System</th>
                  <th className="py-3 px-4">Common Part Numbers &amp; Units</th>
                  <th className="py-3 px-4 text-right">Browse Category / Hub</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                {OBSOLETE_FAMILIES.map((row) => (
                  <tr key={row.system} className="hover:bg-muted/10">
                    <td className="py-4 px-4 font-bold text-primary">{row.system}</td>
                    <td className="py-4 px-4 text-muted-foreground">{row.examples}</td>
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <Link
                        href={row.href}
                        className="text-accent font-bold uppercase tracking-widest text-[10px] hover:underline"
                      >
                        Explore &rarr;
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* How Nameplate Sourcing Works */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              step: '01',
              title: 'Send Nameplate Photo',
              body: 'Share maker, model, full part number, revision letter, and connector photos.',
            },
            {
              step: '02',
              title: 'Yard & Stock Check',
              body: 'Our Bhavnagar sourcing team checks active shelves and Alang vessel removals.',
            },
            {
              step: '03',
              title: 'Inspect & Quote',
              body: 'Receive real photos of the matched unit, condition grade, warranty note, and price.',
            },
            {
              step: '04',
              title: 'Export Dispatch',
              body: 'Antistatic packing and air courier / freight dispatch worldwide from Gujarat, India.',
            },
          ].map((item) => (
            <div key={item.step} className="bg-white border border-border p-6 space-y-2">
              <span className="text-xs font-bold text-accent tracking-widest block">STEP {item.step}</span>
              <h3 className="text-sm font-bold text-primary uppercase">{item.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.body}</p>
            </div>
          ))}
        </section>

        <div className="bg-primary text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold uppercase tracking-wider">Need Urgent Vessel-Down Sourcing?</h2>
            <p className="text-xs text-white/75">
              Reach our Alang / Bhavnagar desk directly at {COMPANY_INFO.phoneDisplay} or {COMPANY_INFO.email}.
            </p>
          </div>
          <Link
            href="/blog/how-to-identify-marine-automation-part-nameplate"
            className="px-6 py-3 bg-accent text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-colors shrink-0"
          >
            Read Nameplate Guide
          </Link>
        </div>

        <FaqSection faqs={SOURCING_FAQS} compact heading="Obsolete Marine Spares — FAQs" />
      </div>
    </main>
  );
}
