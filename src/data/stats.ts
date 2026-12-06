import type { TrustStat } from '../types';

/**
 * Illustrative demo statistics for Phase 1 frontend preview.
 * Replace with verified operational metrics from backend / analytics.
 */
export const MOCK_TRUST_STATS: TrustStat[] = [
  {
    id: 'homes-powered',
    label: 'Homes Powered',
    value: 450,
    suffix: '+',
    description: 'Illustrative demo figure representing residential installations',
    isDemo: true,
  },
  {
    id: 'solar-capacity',
    label: 'Solar Capacity Installed',
    value: 3200,
    suffix: ' kW',
    description: 'Illustrative demo figure across rooftop & commercial sites',
    isDemo: true,
  },
  {
    id: 'happy-customers',
    label: 'Happy Customers',
    value: 500,
    suffix: '+',
    description: 'Illustrative demo figure for homeowner & business clients',
    isDemo: true,
  },
  {
    id: 'years-experience',
    label: 'Years of Experience',
    value: 8,
    suffix: '+',
    description: 'Illustrative demo figure for engineering & solar delivery',
    isDemo: true,
  },
];
