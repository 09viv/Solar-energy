/**
 * Centralized API configuration for future backend integration.
 * In Phase 1 (Frontend Only), all service methods operate on local
 * mock implementations without making real network requests.
 */
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
  useMockData: true,
  simulatedLatencyMs: 650,
  endpoints: {
    consultations: '/consultations',
    contact: '/contact-enquiries',
    solarEstimate: '/solar/estimate',
    projects: '/projects',
    testimonials: '/testimonials',
    faqs: '/faqs',
    solutions: '/solutions',
    trustStats: '/stats',
  },
} as const;
