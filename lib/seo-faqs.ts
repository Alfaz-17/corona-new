export interface FaqEntry {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqEntry[] = [
  {
    question: 'Are your marine spare parts new or used?',
    answer:
      'We supply new, reconditioned, and used marine spare parts sourced from commercial vessels and approved suppliers. The exact condition is clearly stated on each product page and confirmed on your quotation.',
  },
  {
    question: 'Do you ship marine spare parts internationally?',
    answer:
      'Yes. We ship marine automation modules, electronics, and ship spare parts worldwide from Bhavnagar/Alang, Gujarat, India via international air courier and sea/air freight based on urgency and part weight.',
  },
  {
    question: 'How do you verify part condition before dispatch?',
    answer:
      'Every component is physically inspected for nameplate matching, terminal and board integrity, and visual wear prior to dispatch, with functional bench checks carried out where applicable.',
  },
  {
    question: 'What warranty do you offer?',
    answer:
      'Warranty coverage depends on the equipment type and condition (new, reconditioned, or used). Specific warranty terms and duration are provided in writing on your quotation before order confirmation.',
  },
  {
    question: 'Can you source an obsolete or discontinued part number?',
    answer:
      'Yes. Send us the manufacturer name, model, and part number via our quote form or WhatsApp, and our sourcing team in Alang will check current stock and vessel inventory.',
  },
  {
    question: 'Where is Corona Marine Parts located?',
    answer:
      'Our warehouse and office are at Plot No. F/14/4, Godown No. A/11 Best Industrial Park, Madhiya Road, Kumbharwada, Bhavnagar, Gujarat 364006, India — serving the Alang Ship Recycling Yard.',
  },
];

export function getCategoryFaqs(categoryName: string): FaqEntry[] {
  const lower = categoryName.toLowerCase();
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
      question: `Which countries do you ship ${lower} to?`,
      answer: `We export worldwide to repair yards, ship managers, and vessel agents across Asia, the Middle East, Europe, and the Americas via DHL/FedEx air courier and international freight.`,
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
      answer: `Send your vessel equipment model, existing part number, or nameplate photo via WhatsApp or our enquiry form. Our technical team will verify part-number compatibility before you confirm the order.`,
    },
    {
      question: `Do you ship ${productTitle} internationally?`,
      answer: `Yes. Corona Marine Parts dispatches worldwide from Alang/Bhavnagar, Gujarat, India using export-grade packaging and international courier or air/sea freight.`,
    },
    {
      question: `Are warranty terms included with ${productTitle}?`,
      answer: `Applicable warranty terms and inspection documentation for this ${categoryName.toLowerCase()} unit are stated clearly on your formal quote before payment and dispatch.`,
    },
  ];
}
