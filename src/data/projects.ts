import { solarImages } from '../assets/images';
import type { Project } from '../types';

/**
 * Sample / demo project entries for layout and capability demonstration.
 * Explicitly flagged as demo data — replace with verified Solar Source
 * portfolio projects before production deployment.
 */
export const MOCK_PROJECTS: Project[] = [
  {
    id: 'demo-res-01',
    title: 'Elevated Pergola Rooftop System',
    category: 'Residential',
    capacityKw: 5,
    location: 'Pune, Maharashtra (Sample)',
    description:
      'Illustrative 5 kW elevated residential rooftop installation designed to preserve open terrace space while offsetting household air-conditioning loads.',
    image: solarImages.solutionResidential,
    systemType: 'On-Grid Monocrystalline',
    isDemo: true,
  },
  {
    id: 'demo-res-02',
    title: 'Modern Villa Rooftop Array',
    category: 'Residential',
    capacityKw: 8,
    location: 'Bengaluru, Karnataka (Sample)',
    description:
      'Sample 8 kW flush-mounted home solar setup paired with smart generation monitoring and neat concealed conduit routing.',
    image: solarImages.heroSolarHome,
    systemType: 'On-Grid Half-Cut Mono',
    isDemo: true,
  },
  {
    id: 'demo-com-01',
    title: 'Corporate Office Rooftop Plant',
    category: 'Commercial',
    capacityKw: 45,
    location: 'Hyderabad, Telangana (Sample)',
    description:
      'Illustrative 45 kW commercial rooftop array engineered to power daytime HVAC, workstations, and common building utilities.',
    image: solarImages.solutionCommercial,
    systemType: 'Commercial String Inverter',
    isDemo: true,
  },
  {
    id: 'demo-com-02',
    title: 'Multi-Tower Housing Society System',
    category: 'Commercial',
    capacityKw: 60,
    location: 'Navi Mumbai, Maharashtra (Sample)',
    description:
      'Sample 60 kW housing society solar installation tailored for shared lifts, water pumping stations, and landscaped lighting.',
    image: solarImages.solutionSociety,
    systemType: 'Net-Metered Society Plant',
    isDemo: true,
  },
  {
    id: 'demo-ind-01',
    title: 'Manufacturing Warehouse Shed Array',
    category: 'Industrial',
    capacityKw: 150,
    location: 'Ahmedabad, Gujarat (Sample)',
    description:
      'Illustrative 150 kW industrial metal-roof solar installation utilizing non-penetrating standing-seam clamps for heavy machinery offset.',
    image: solarImages.solutionIndustrial,
    systemType: 'Industrial High-Yield PV',
    isDemo: true,
  },
  {
    id: 'demo-ind-02',
    title: 'Logistics Hub Hybrid Backup Unit',
    category: 'Industrial',
    capacityKw: 25,
    location: 'Jaipur, Rajasthan (Sample)',
    description:
      'Sample 25 kW hybrid solar + battery storage configuration built for uninterrupted office operations and critical loading-bay power.',
    image: solarImages.solutionOffgrid,
    systemType: 'Hybrid Solar + Storage',
    isDemo: true,
  },
];
