import type { Testimonial } from '../types';

/**
 * Sample testimonials for Phase 1 frontend demonstration.
 * Explicitly marked as DEMO CONTENT — replace with genuine verified
 * customer feedback before live launch.
 */
export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 'demo-review-1',
    customerName: 'Aarav Kulkarni (Sample)',
    location: 'Pune, Maharashtra',
    systemSize: '5 kW Residential On-Grid',
    rating: 5,
    feedback:
      'The engineering team explained every step clearly—from shadow assessment to net-metering paperwork. Our elevated terrace structure looks clean and our daytime electricity usage is well covered.',
    avatarInitials: 'AK',
    isDemo: true,
  },
  {
    id: 'demo-review-2',
    customerName: 'Meera Deshmukh (Sample)',
    location: 'Bengaluru, Karnataka',
    systemSize: '3 kW Home Solar',
    rating: 5,
    feedback:
      'Everything from site inspection to commissioning stayed on schedule. Having clear guidance on subsidy portal steps saved us weeks of confusion.',
    avatarInitials: 'MD',
    isDemo: true,
  },
  {
    id: 'demo-review-3',
    customerName: 'Vikram Patel (Sample)',
    location: 'Ahmedabad, Gujarat',
    systemSize: '30 kW Commercial Office',
    rating: 5,
    feedback:
      'Moving our office daytime air-conditioning load onto rooftop solar made our monthly energy bills far more predictable. The cabling and safety finish was top-notch.',
    avatarInitials: 'VP',
    isDemo: true,
  },
  {
    id: 'demo-review-4',
    customerName: 'Sunita Nair (Sample)',
    location: 'Hyderabad, Telangana',
    systemSize: '20 kW Housing Society',
    rating: 4,
    feedback:
      'Our managing committee appreciated the transparent sizing proposal and neat terrace layout. Common-area lift and pump power costs dropped noticeably.',
    avatarInitials: 'SN',
    isDemo: true,
  },
];
