import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import { COMPANY_INFO, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Corona Marine Parts describing how enquiry, order, and contact information is handled.',
  keywords: ['Corona Marine Parts privacy policy', 'marine spares enquiry privacy'],
  alternates: { canonical: '/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy | Corona Marine Parts',
    description: 'Privacy Policy for Corona Marine Parts describing how enquiry, order, and contact information is handled.',
    url: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen pb-20 pt-36 bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Privacy Policy', href: '/privacy-policy' }]} />
        <h1 className="text-3xl md:text-5xl font-bold text-primary uppercase tracking-tight mb-8">
          Privacy Policy
        </h1>
        <div className="bg-white border border-border p-8 md:p-12 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            <strong>{COMPANY_INFO.name}</strong> respects the privacy of ship owners, marine engineers, procurement teams,
            and website visitors. This policy explains what information we collect when you request a quote or browse our site.
          </p>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">1. Information We Collect</h2>
          <p>
            When you submit a product enquiry, contact form, or order request, we collect the details you provide—such as your name,
            company name, phone number, email address, required part numbers, and delivery instructions.
          </p>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">2. How We Use Information</h2>
          <p>
            We use your contact and enquiry details solely to verify part compatibility, prepare quotations, coordinate inspection photos,
            arrange shipping and export documentation, and respond to technical questions.
          </p>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">3. Analytics &amp; Cookies</h2>
          <p>
            We use standard website analytics to understand aggregate page traffic and improve catalog searchability. We do not sell
            or rent customer contact information to third parties.
          </p>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider pt-2">4. Contact Us</h2>
          <p>
            For questions regarding your enquiry records or this policy, contact{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} className="text-primary font-bold underline">
              {COMPANY_INFO.email}
            </a>{' '}
            or call {COMPANY_INFO.phoneDisplay}. Address: {COMPANY_INFO.fullAddress}.
          </p>
          <div className="pt-4">
            <Link href="/contact" className="inline-block px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors">
              Contact Our Team
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
