import { solarImages } from '../assets/images';
import type { Service } from '../types';

export const SOLAR_SOLUTIONS: Service[] = [
  {
    id: 'residential-rooftop',
    title: 'Residential Rooftop Solar',
    shortTitle: 'Residential Solar',
    description:
      'Tailored rooftop solar systems for independent homes, bungalows, and villas—engineered to maximize terrace usability and monthly savings.',
    image: solarImages.solutionResidential,
    route: '/residential-solar',
    badge: 'Most Popular',
    highlights: [
      'Custom elevated or flush mounting structures',
      'Eligible for applicable residential subsidy schemes',
      'Clean DC/AC wiring with surge protection',
    ],
  },
  {
    id: 'commercial-solar',
    title: 'Commercial Solar Solutions',
    shortTitle: 'Commercial Solar',
    description:
      'High-yield solar arrays for offices, showrooms, clinics, schools, and retail complexes seeking predictable daytime energy costs.',
    image: solarImages.solutionCommercial,
    route: '/commercial-solar',
    badge: 'High ROI',
    highlights: [
      'Offset peak daytime commercial tariff slabs',
      'Accelerated depreciation benefits as per tax norms',
      'Minimal disruption during installation',
    ],
  },
  {
    id: 'industrial-solar',
    title: 'Industrial Solar Solutions',
    shortTitle: 'Industrial Solar',
    description:
      'Scalable kilowatt-to-megawatt solar plants designed for manufacturing sheds, warehouses, and logistics hubs.',
    image: solarImages.solutionIndustrial,
    route: '/commercial-solar#industrial-solar',
    highlights: [
      'Non-penetrating sheet-metal roof clamps',
      'High-capacity string inverters & safety switchgear',
      'Detailed shadow & structural load engineering',
    ],
  },
  {
    id: 'housing-society',
    title: 'Housing Society Solar',
    shortTitle: 'Housing Societies',
    description:
      'Shared solar plants for apartment RWAs to power lifts, water pumps, corridor lighting, and clubhouse amenities sustainably.',
    image: solarImages.solutionSociety,
    route: '/residential-solar#housing-society',
    highlights: [
      'Reduces recurring society maintenance charges',
      'Multi-block terrace layout optimization',
      'Committee presentation & technical audit support',
    ],
  },
  {
    id: 'on-grid-solar',
    title: 'On-Grid Solar Systems',
    shortTitle: 'On-Grid Solar',
    description:
      'Grid-tied solar installations that export surplus daytime energy back to the utility grid via net metering for maximum bill reduction.',
    image: solarImages.solutionOngrid,
    route: '/residential-solar#on-grid',
    highlights: [
      'No battery replacement costs required',
      'Seamless synchronization with DISCOM grid',
      'Real-time mobile app generation tracking',
    ],
  },
  {
    id: 'off-grid-solar',
    title: 'Off-Grid Solar Systems',
    shortTitle: 'Off-Grid Solar',
    description:
      'Self-reliant solar plus lithium/tubular battery storage solutions built for areas with frequent grid outages or remote sites.',
    image: solarImages.solutionOffgrid,
    route: '/residential-solar#off-grid',
    highlights: [
      'Uninterrupted backup during power cuts',
      'Intelligent hybrid/MPPT charge controllers',
      'Expandable battery bank architecture',
    ],
  },
];
