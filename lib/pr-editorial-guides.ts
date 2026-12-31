import type { EditorialGuide } from './editorial-guides';
import products from './pr-electronics-products.json';

export const PR_CATALOGUE_URL = '/pr-electronics-catalogue.pdf';

const productFor = (model: string) => products.find((p) => p.modelNumber === model);
const productLinks = (models: string[]) => models.map((model) => {
  const product = productFor(model);
  return product ? `<a href="/product/${product.slug}">${product.title}</a>` : '';
}).filter(Boolean).join(' · ');

export const PR_GUIDE_MODELS: Record<string, string[]> = {
  'pr-2231-vs-2237-trip-amplifier-guide': ['2231', '2237'],
  'pr-2204-2284-isolation-amplifier-selection': ['2204', '2284', '3186B2', '6185'],
  'pr-ex-interfaces-buyer-checklist': ['5104B', '5105B', '5202B'],
  'pr-2220-2229-power-supply-guide': ['2220', '2229'],
  'pr-electronics-marine-module-catalogue-guide': products.map((p) => p.modelNumber),
};

const catalogue = `<p><a href="${PR_CATALOGUE_URL}" target="_blank" rel="noopener">View the PR electronics photo catalogue (PDF, 25 pages)</a>. The photos help identify the family. Confirm the full nameplate code and the actual unit condition with your quote.</p>`;
const hub = '<a href="/products/pr-electronics">PR electronics marine spare parts</a>';
const brand = '<a href="/brand/pr-electronics">PR electronics brand directory</a>';

type GuideInput = Pick<EditorialGuide, 'slug' | 'title' | 'shortLabel' | 'metaTitle' | 'metaDescription' | 'primaryKeyword' | 'keywords' | 'excerpt' | 'content'> & { hero: string };
function guide(input: GuideInput): EditorialGuide {
  const { hero, ...fields } = input;
  return {
    ...fields,
    _id: 'guide-' + fields.slug,
    image: productFor(hero)?.image || '/marine-automation-new.png',
    date: '2026-12-31T10:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['pr-electronics'],
    relatedBrandSlugs: ['pr-electronics'],
    relatedLinks: [
      { label: 'PR electronics spare parts', href: '/products/pr-electronics' },
      { label: 'PR electronics brand', href: '/brand/pr-electronics' },
      { label: 'PR photo catalogue (PDF)', href: PR_CATALOGUE_URL },
    ],
    content: fields.content + catalogue,
  };
}

export const PR_EDITORIAL_GUIDES: EditorialGuide[] = [
  guide({
    slug: 'pr-2231-vs-2237-trip-amplifier-guide',
    title: 'PR 2231 vs 2237 Trip Amplifier: What to Check Before Ordering',
    shortLabel: 'PR 2231 vs 2237',
    metaTitle: 'PR 2231 vs 2237 Trip Amplifier | Corona Marine',
    metaDescription: 'Compare the PR 2231 and PR 2237 trip amplifiers by nameplate, input, relay function and supply before requesting a marine spare quote.',
    primaryKeyword: 'PR 2231 vs 2237',
    keywords: ['PR 2231', 'PR 2237', 'PR electronics trip amplifier'],
    excerpt: 'Both model numbers refer to trip amplifiers. The full code and application determine whether a proposed unit is suitable.',
    hero: '2231',
    content: `<p>The PR 2231 and PR 2237 are trip amplifiers used for monitoring signals and switching relay outputs. A shared function does not establish interchangeability. Start with the installed unit’s complete label.</p>
    <h2>Compare the information that matters</h2>
    <table><thead><tr><th>Check</th><th>What to record</th></tr></thead><tbody>
    <tr><td>Model</td><td>PR 2231 or PR 2237, including every suffix and revision.</td></tr>
    <tr><td>Input</td><td>Signal type and range from the nameplate or approved documentation.</td></tr>
    <tr><td>Supply and outputs</td><td>Supply rating, relay requirements and socket or mounting details.</td></tr>
    <tr><td>Configuration</td><td>Existing setpoints and documented operating requirements.</td></tr></tbody></table>
    <h2>Can a 2237 replace a 2231?</h2>
    <p>Do not assume a direct replacement from the model number alone. Have the responsible engineer compare the exact versions and manufacturer documentation. A similar front panel can conceal different electrical requirements.</p>
    <h2>Request the right spare</h2>
    <p>Send a clear front and side-label photo, the vessel system name and the required quantity. Browse ${productLinks(['2231', '2237'])} or the ${hub}.</p>
    <h2>What if the original label is difficult to read?</h2>
    <p>Share the remaining label text, a photo of the front and socket, and the equipment drawing if available. Tell us which information is missing. A quote can then identify what still needs verification before an order is placed.</p>
    <p>For technical references, consult the <a href="https://www.prelectronics.com/media/zdnjsq3j/2231v106_uk.pdf">PR 2231 manual</a> and <a href="https://www.prelectronics.com/media/hhmks1vc/2237v102.pdf">PR 2237 manual</a>.</p>`,
  }),
  guide({
    slug: 'pr-2204-2284-isolation-amplifier-selection',
    title: 'Choosing a PR 2204 or 2284 Isolation Amplifier for Marine Signals',
    shortLabel: 'PR isolation amplifier selection',
    metaTitle: 'PR 2204 & 2284 Isolation Amplifiers | Corona Marine',
    metaDescription: 'A buyer checklist for PR 2204 and 2284 isolation amplifiers, including signal type, supply, mounting and label checks for ship automation.',
    primaryKeyword: 'PR 2204 isolation amplifier',
    keywords: ['PR 2284 isolation amplifier', 'PR electronics signal isolator', 'marine signal isolation'],
    excerpt: 'Use signal type, supply and the installed mounting arrangement to narrow down an isolation amplifier enquiry.',
    hero: '2204',
    content: `<p>When sourcing a PR 2204 or 2284, identify the signal path first. Isolation amplifiers are selected for the signals and supply used by the installed system. The model name alone does not confirm compatibility.</p>
    <h2>Record the existing loop</h2>
    <p>Collect the input and output signal types, their documented ranges, supply rating and mounting arrangement. Note whether the control system expects a current or voltage signal. Use the equipment documentation and have a qualified engineer verify the loop requirements.</p>
    <h2>Compare available models</h2>
    <p>The ${productLinks(['2204', '2284'])} listings cover two isolation amplifier models. If the application instead calls for a loop-powered or two-wire isolator, review ${productLinks(['6185', '3186B2'])} as separate product families. These are not automatic substitutes.</p>
    <h2>What to send with a quote</h2>
    <p>Include a readable label photo, the full part number, the number of units and any documented signal requirements. Our ${brand} and ${hub} let you browse the available model pages.</p>
    <h2>Why distinguish isolation from conversion?</h2>
    <p>A loop-powered isolator and a separately supplied amplifier can have different installation requirements. Record how the installed module is powered and whether the receiving system expects the same signal type. Ask the responsible engineer to verify the proposed model against the loop documentation.</p>`,
  }),
  guide({
    slug: 'pr-ex-interfaces-buyer-checklist',
    title: 'PR 5104B, 5105B and 5202B: A Buyer Checklist for Ex Interfaces',
    shortLabel: 'PR Ex interface checklist',
    metaTitle: 'PR 5104B, 5105B & 5202B Buyer Guide | Corona Marine',
    metaDescription: 'Understand the different roles of PR 5104B, 5105B and 5202B and the model and certification details to confirm before requesting a quote.',
    primaryKeyword: 'PR 5104B Ex repeater',
    keywords: ['PR 5105B isolated driver', 'PR 5202B pulse isolator', 'PR electronics Ex interface'],
    excerpt: 'These PR interfaces serve different signal roles. Verify the exact variant and applicable certification before selecting a unit.',
    hero: '5202B',
    content: `<p>PR 5104B, 5105B and 5202B are different interface families. A repeater power supply, an isolated driver and a pulse isolator solve different signal requirements.</p>
    <h2>Start with the signal direction</h2>
    <ul><li>${productLinks(['5104B'])} is an Ex repeater power supply family.</li>
    <li>${productLinks(['5105B'])} is an isolated driver family.</li>
    <li>${productLinks(['5202B'])} is a pulse isolator family.</li></ul>
    <h2>Check the exact variant</h2>
    <p>Photograph the full model code and certification markings. Record the application, input and output requirements and supply. A qualified engineer must confirm the applicable certificate, installation requirements and suitability for the hazardous area before use.</p>
    <h2>Prepare a purchasing enquiry</h2>
    <p>Send the label photo, required quantity and the original equipment documentation where available. Consult the <a href="https://www.prelectronics.com/sa/products/i-s-interfaces/5200/pulse-isolator-5202b/">manufacturer’s 5202B product information</a> for variant-specific details. Browse ${hub} for related listings.</p>`,
  }),
  guide({
    slug: 'pr-2220-2229-power-supply-guide',
    title: 'PR 2220 and 2229 Power Supply Modules: Replacement Sourcing Guide',
    shortLabel: 'PR 2220 and 2229 sourcing',
    metaTitle: 'PR 2220 & 2229 Power Supply Guide | Corona Marine',
    metaDescription: 'Sourcing PR 2220 and 2229? Check the supply label, output rating and mounting details before ordering marine automation power modules.',
    primaryKeyword: 'PR 2220 power supply',
    keywords: ['PR 2229 voltage regulator', 'PR electronics power supply spares'],
    excerpt: 'A practical sourcing checklist for identifying the right PR 2220 or 2229 power module.',
    hero: '2220',
    content: `<p>When an older marine automation panel needs a power module, the exact label matters. The PR 2220 switchmode power supply and PR 2229 voltage regulator are distinct listings. Confirm the installed model before requesting a replacement.</p>
    <h2>Collect the nameplate details</h2>
    <p>Record the complete model and suffix, input supply, required output rating and mounting arrangement. Include a clear photo of the front and side label. If the original equipment documentation differs from the label, ask the responsible engineer to resolve the discrepancy.</p>
    <h2>Compare the quotations</h2>
    <p>Review the proposed unit’s condition, exact part code, test information and written terms. A similar enclosure does not establish electrical compatibility. Browse ${productLinks(['2220', '2229'])} for the corresponding model pages.</p>
    <h2>Check product lifecycle information</h2>
    <p>The <a href="https://www.prelectronics.com/in/downloads/product-documentation/obsolete-product-cross-references/">PR electronics obsolete product cross-reference list</a> is a starting point for checking lifecycle guidance. Confirm any proposed alternative against the application and manufacturer documentation.</p>
    <h2>Should you order by the front label alone?</h2>
    <p>Include the side label and the original equipment reference when available. A purchasing team can use these details to distinguish a matching unit from a similar-looking module. Confirm the final part code and condition on the quotation.</p>
    <p>Send your part number and quantity to <a href="/contact">request a quote</a>, or browse ${hub}.</p>`,
  }),
  guide({
    slug: 'pr-electronics-marine-module-catalogue-guide',
    title: 'PR Electronics Marine Spare Parts Catalogue: Find Your Model',
    shortLabel: 'PR electronics catalogue guide',
    metaTitle: 'PR Electronics Marine Spares Catalogue | Corona Marine',
    metaDescription: 'Browse the PR electronics photo catalogue by model, from 2231 and 2237 to 5104B and 5202B. Find product pages and request a quote.',
    primaryKeyword: 'PR electronics marine spare parts catalogue',
    keywords: ['PR electronics catalogue PDF', 'PR electronics spares India', 'PR 2231', 'PR 2237'],
    excerpt: 'Use the photo catalogue to locate a model, open its product page and send the details needed for a quote.',
    hero: '2237',
    content: `<p>Use this guide to find a PR electronics model by function. The photo catalogue shows physical views of the modules. Always confirm the complete model suffix against the unit label.</p>
    <h2>Trip amplifiers and controllers</h2><p>${productLinks(['2231', '2237', '4131', '2287', '2286', '2289'])}</p>
    <h2>Isolation and signal interfaces</h2><p>${productLinks(['2204', '2284', '3186B2', '6185', '5202B', '5104B', '5105B'])}</p>
    <h2>Power, transmitters and displays</h2><p>${productLinks(['2220', '2229', '4114', '4501', '5531B'])}</p>
    <h2>How to request a matching unit</h2>
    <p>Send the model code, a readable label photo, required quantity and the vessel system name. Ask for the unit’s condition and current availability in writing. Browse ${hub} or the ${brand}.</p>
    <h2>Use the photo catalogue alongside the product pages</h2>
    <p>Find the closest front-panel appearance in the PDF, then open the model page above. The catalogue contains multiple views and packaged units. If the label in your installation differs from the pictured unit, include that difference in your enquiry for review.</p>`,
  }),
];
