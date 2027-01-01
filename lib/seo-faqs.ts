export interface FaqEntry {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqEntry[] = [
  {
    question: 'Are your marine and vessel spare parts new or used?',
    answer:
      'We supply new, unused surplus, and used ship and vessel spare parts sourced from commercial vessels and approved suppliers. The exact condition is clearly stated on each product page and confirmed on your quotation.',
  },
  {
    question: 'Do you ship marine machinery and vessel spare parts worldwide?',
    answer:
      'Yes. In-stock ship spare parts and marine machinery spares dispatch within 24 hours from Bhavnagar/Alang, Gujarat, India via international air courier and freight to every major port worldwide — including Singapore, Dubai, Fujairah, Rotterdam, Piraeus, Istanbul, Houston, and Indian ports (Mumbai, Mundra, Kandla, Kochi, Chennai, Visakhapatnam).',
  },
  {
    question: 'How do you verify part condition before dispatch?',
    answer:
      'Every component is physically inspected for nameplate matching, terminal and board integrity, and visual wear prior to dispatch, with functional bench checks carried out where applicable and pre-dispatch photos shared before courier handover.',
  },
  {
    question: 'What warranty and return policy do you offer?',
    answer:
      'All supplied spare parts include a 30-day return & replacement policy alongside unit warranty coverage stated in writing on your quotation prior to confirmation.',
  },
  {
    question: 'Can you source an obsolete or discontinued part number?',
    answer:
      'Yes. Send us the manufacturer name, model, and part number via our quote form or email, and our sourcing team in Alang will check current stock and vessel inventory.',
  },
  {
    question: 'Where is Corona Marine Parts located?',
    answer:
      'Our warehouse and office are at Plot No. F/14/4, Godown No. A/11 Best Industrial Park, Madhiya Road, Kumbharwada, Bhavnagar, Gujarat 364006, India — serving the Alang Ship Recycling Yard.',
  },
];

export function getCategoryFaqs(categoryName: string): FaqEntry[] {
  const lower = categoryName.toLowerCase();
  if (lower === 'ballast water treatment systems') {
    return [
      {
        question: 'Is BWTS the same as a ballast water management system?',
        answer: 'In everyday use the terms often overlap. IMO documents use ballast water management system (BWMS).',
      },
      {
        question: 'Can you supply parts for older systems?',
        answer: 'We source marine parts from vessels recycled at Alang. Send the full part number and we will check availability.',
      },
      {
        question: 'Will a used part fit my system?',
        answer: 'Compare the part number, revision and connectors. Confirm suitability with the maker’s documentation or a qualified service engineer before fitting parts that affect treatment or safety.',
      },
    ];
  }
  return [
    {
      question: `Can you supply obsolete or older ${lower} modules?`,
      answer: `Yes. Because we source directly from decommissioned commercial vessels at Alang Shipyard, we frequently supply discontinued and legacy ${lower} that OEMs no longer manufacture.`,
    },
    {
      question: `How are ${lower} inspected before shipping?`,
      answer: `Each unit undergoes physical inspection, nameplate/part-number verification, and condition checks before packing. Functional bench checks are performed where test rigs are applicable, and inspection photos are shared prior to dispatch.`,
    },
    {
      question: `What details do you need to quote ${lower}?`,
      answer: `Please share the manufacturer name, model or part number, nameplate photo if available, required quantity, and destination port or city. We respond with availability, condition, and pricing.`,
    },
    {
      question: `Which ports do you ship ${lower} to?`,
      answer: `In-stock ${lower} units dispatch within 24 hours from Gujarat, India to every major global port across Asia, the Middle East, Europe, and the Americas via DHL/FedEx air courier and international freight.`,
    },
  ];
}

export function getProductFaqs(
  productTitle: string,
  categoryName: string,
  conditionLabel: string
): FaqEntry[] {
  return [
    {
      question: `What condition is this ${productTitle} supplied in?`,
      answer: `This ${productTitle} (${categoryName}) is offered in ${conditionLabel} condition. Exact unit condition, nameplate details, and test status are verified and shared with your quotation prior to dispatch.`,
    },
    {
      question: `How can I confirm compatibility for ${productTitle}?`,
      answer: `Send your vessel equipment model, existing part number, or nameplate photo via our enquiry form or email. Our technical team will verify part-number compatibility before you confirm the order.`,
    },
    {
      question: `How fast do you ship ${productTitle}, and to which ports?`,
      answer: `Confirmed in-stock units dispatch within 24 hours from Alang/Bhavnagar, Gujarat, India using ESD export packaging with worldwide courier and freight delivery to every major marine port globally.`,
    },
    {
      question: `What return and warranty policy applies to ${productTitle}?`,
      answer: `Every supplied ${categoryName.toLowerCase()} unit is backed by our 30-day return policy (terms and written warranty duration stated clearly on your formal quote before payment and dispatch).`,
    },
  ];
}
