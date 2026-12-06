import { FAQ_DATA } from '../data/faqs';
import { MOCK_PROJECTS } from '../data/projects';
import { SOLAR_SOLUTIONS } from '../data/solutions';
import { MOCK_TRUST_STATS } from '../data/stats';
import { MOCK_TESTIMONIALS } from '../data/testimonials';
import type {
  ApiResponse,
  Consultation,
  ConsultationResponse,
  ContactEnquiry,
  FAQ,
  Project,
  ProjectCategory,
  Service,
  SolarCalculatorInput,
  SolarEstimate,
  Testimonial,
  TrustStat,
} from '../types';
import { calculateSolarEstimate } from '../utils/solarCalculator';
import { normalizeIndianMobile } from '../utils/validation';
import { API_CONFIG } from './apiConfig';

function simulateDelay(ms: number = API_CONFIG.simulatedLatencyMs): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function generateMockReferenceId(prefix: string): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${randomDigits}`;
}

/**
 * Placeholder service for consultation lead form submission (Phase 1: frontend-only simulation).
 * Future backend integration: replace mock return with fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.consultations}`).
 */
export async function submitConsultationEnquiry(
  payload: Consultation
): Promise<ApiResponse<ConsultationResponse>> {
  await simulateDelay();

  const sanitized: Consultation = {
    ...payload,
    fullName: payload.fullName.trim(),
    mobileNumber: normalizeIndianMobile(payload.mobileNumber),
    city: payload.city.trim(),
  };

  return {
    success: true,
    isMock: true,
    timestamp: new Date().toISOString(),
    data: {
      referenceId: generateMockReferenceId('SS-CON'),
      submittedAt: new Date().toISOString(),
      message:
        'Thank you! Your consultation request has been recorded in this frontend preview. No real data was transmitted.',
      data: sanitized,
    },
  };
}

/**
 * Placeholder service for general Contact Us page enquiry (Phase 1: frontend-only simulation).
 */
export async function submitContactEnquiry(
  payload: ContactEnquiry
): Promise<ApiResponse<{ referenceId: string; message: string }>> {
  await simulateDelay();

  return {
    success: true,
    isMock: true,
    timestamp: new Date().toISOString(),
    data: {
      referenceId: generateMockReferenceId('SS-MSG'),
      message: `Thank you, ${payload.fullName.trim()}. Your enquiry has been simulated successfully in this Phase 1 frontend preview.`,
    },
  };
}

/**
 * Placeholder service for solar savings estimation.
 * Delegates math to pure utility `calculateSolarEstimate`.
 */
export async function getSolarEstimate(
  input: SolarCalculatorInput
): Promise<ApiResponse<SolarEstimate>> {
  return {
    success: true,
    isMock: true,
    timestamp: new Date().toISOString(),
    data: calculateSolarEstimate(input),
  };
}

/**
 * Placeholder service returning sample/demo projects, optionally filtered by category.
 */
export async function getProjects(
  category?: ProjectCategory | 'All Projects'
): Promise<ApiResponse<Project[]>> {
  const filtered =
    !category || category === 'All Projects'
      ? MOCK_PROJECTS
      : MOCK_PROJECTS.filter((project) => project.category === category);

  return {
    success: true,
    isMock: true,
    timestamp: new Date().toISOString(),
    data: filtered,
  };
}

/**
 * Placeholder service returning sample/demo testimonials.
 */
export async function getTestimonials(): Promise<ApiResponse<Testimonial[]>> {
  return {
    success: true,
    isMock: true,
    timestamp: new Date().toISOString(),
    data: MOCK_TESTIMONIALS,
  };
}

/**
 * Placeholder service returning FAQ entries.
 */
export async function getFAQs(): Promise<ApiResponse<FAQ[]>> {
  return {
    success: true,
    isMock: true,
    timestamp: new Date().toISOString(),
    data: FAQ_DATA,
  };
}

/**
 * Placeholder service returning Solar Source solution offerings.
 */
export async function getSolutions(): Promise<ApiResponse<Service[]>> {
  return {
    success: true,
    isMock: true,
    timestamp: new Date().toISOString(),
    data: SOLAR_SOLUTIONS,
  };
}

/**
 * Placeholder service returning illustrative demo statistics.
 */
export async function getTrustStats(): Promise<ApiResponse<TrustStat[]>> {
  return {
    success: true,
    isMock: true,
    timestamp: new Date().toISOString(),
    data: MOCK_TRUST_STATS,
  };
}
