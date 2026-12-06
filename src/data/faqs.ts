import type { FAQ } from '../types';

export const FAQ_DATA: FAQ[] = [
  {
    id: 'faq-cost',
    question: 'How much does rooftop solar installation cost?',
    answer:
      'Rooftop solar installation cost depends on system capacity (kW), mounting structure height (flush vs. elevated pergola), panel technology, inverter type, and site wiring requirements. Use our Solar Savings Calculator above for an illustrative estimate, or book a free site inspection for a customized quote.',
    category: 'Pricing',
  },
  {
    id: 'faq-3kw-generation',
    question: 'How much electricity can a 3kW solar system generate?',
    answer:
      'Depending on your city, roof orientation, shading, and seasonal weather, a 3 kW rooftop solar system typically generates around 350 to 400 units (kWh) of electricity per month on average across sunny regions in India—roughly 4,200 to 4,800 units annually.',
    category: 'Performance',
  },
  {
    id: 'faq-lifespan',
    question: 'How long do solar panels last?',
    answer:
      'Modern Tier-1 solar panels are designed to operate reliably for 25 years or more, typically backed by long-term linear performance warranties. Inverters generally have a lifespan of 8 to 12 years depending on model and operating environment.',
    category: 'Durability',
  },
  {
    id: 'faq-subsidy',
    question: 'Is government subsidy available?',
    answer:
      'Yes, eligible residential homeowners installing grid-connected rooftop solar systems with DCR-compliant panels can apply for central financial assistance under government schemes such as PM Surya Ghar: Muft Bijli Yojana, subject to official eligibility criteria and DISCOM rules. Commercial and industrial installations typically benefit from tax depreciation rather than residential subsidies.',
    category: 'Subsidy',
  },
  {
    id: 'faq-timeline',
    question: 'How long does installation take?',
    answer:
      'Physical rooftop installation for a standard residential system typically takes 2 to 4 days once engineering design and materials are ready. End-to-end commissioning—including DISCOM feasibility approval and net-meter installation—usually takes 3 to 6 weeks depending on local utility timelines.',
    category: 'Process',
  },
  {
    id: 'faq-ongrid-offgrid',
    question: 'What is the difference between on-grid and off-grid solar?',
    answer:
      'An on-grid solar system connects directly to the utility grid and uses net metering to export surplus daytime electricity and reduce your power bill without needing batteries. An off-grid solar system stores energy in batteries so you can power loads independently during grid outages or in locations without reliable grid supply.',
    category: 'Technology',
  },
  {
    id: 'faq-maintenance',
    question: 'What maintenance is required?',
    answer:
      'Rooftop solar systems have no moving parts and require minimal maintenance—primarily periodic water cleaning of panel glass (every 2–4 weeks depending on local dust) and an annual electrical & inverter health inspection.',
    category: 'Maintenance',
  },
];
