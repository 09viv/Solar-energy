import type { NavItem } from '../types';

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Residential Solar',
    to: '/residential-solar',
    children: [
      {
        label: 'Residential Rooftop Solar',
        to: '/residential-solar',
        description: 'Custom solar systems for independent homes & villas',
      },
      {
        label: 'Housing Society Solar',
        to: '/residential-solar#housing-society',
        description: 'Common-area power savings for apartment complexes',
      },
      {
        label: 'On-Grid & Off-Grid Systems',
        to: '/residential-solar#system-types',
        description: 'Net-metered or battery-backed configurations',
      },
    ],
  },
  {
    label: 'Commercial Solar',
    to: '/commercial-solar',
    children: [
      {
        label: 'Commercial Solar Solutions',
        to: '/commercial-solar',
        description: 'Offices, retail, hospitals & educational campuses',
      },
      {
        label: 'Industrial Solar Solutions',
        to: '/commercial-solar#industrial-solar',
        description: 'High-capacity installations for factories & warehouses',
      },
    ],
  },
  { label: 'About Us', to: '/about' },
  { label: 'Our Projects', to: '/projects' },
  { label: 'Contact Us', to: '/contact' },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Projects', to: '/projects' },
  { label: 'Contact Us', to: '/contact' },
] as const;

export const FOOTER_SERVICE_LINKS = [
  { label: 'Residential Solar', to: '/residential-solar' },
  { label: 'Commercial Solar', to: '/commercial-solar' },
  { label: 'Industrial Solar', to: '/commercial-solar#industrial-solar' },
  { label: 'On-Grid Solar', to: '/residential-solar#on-grid' },
  { label: 'Off-Grid Solar', to: '/residential-solar#off-grid' },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms-and-conditions' },
] as const;

/**
 * Contact placeholders — replace with verified business details before launch.
 */
export const CONTACT_PLACEHOLDERS = {
  address: '[Business Address]',
  phone: '[Business Phone]',
  email: '[Business Email]',
} as const;

export const SOCIAL_CHANNELS = [
  { name: 'Instagram', label: 'Instagram' },
  { name: 'Facebook', label: 'Facebook' },
  { name: 'LinkedIn', label: 'LinkedIn' },
  { name: 'YouTube', label: 'YouTube' },
] as const;
