export type PropertyType = 'Residential' | 'Commercial';

export type ProjectCategory = 'Residential' | 'Commercial' | 'Industrial';

export interface Consultation {
  fullName: string;
  mobileNumber: string;
  city: string;
  monthlyBill: number;
  propertyType: PropertyType;
  source?: string;
}

export interface ContactEnquiry {
  fullName: string;
  email: string;
  mobileNumber: string;
  city: string;
  propertyType: PropertyType;
  message: string;
}

export interface ConsultationResponse {
  referenceId: string;
  submittedAt: string;
  message: string;
  data: Consultation;
}

export interface SolarCalculatorInput {
  monthlyBill: number;
  tariffPerUnit: number;
  city: string;
  propertyType: PropertyType;
}

export interface SolarEstimate {
  recommendedCapacityKw: number;
  estimatedMonthlyGenerationUnits: number;
  estimatedMonthlySavings: number;
  estimatedAnnualSavings: number;
  estimatedInstallationCost: number;
  estimatedPaybackYears: number;
  estimatedRoofAreaSqFt: number;
  estimatedCo2OffsetKgPerYear: number;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  capacityKw: number;
  location: string;
  description: string;
  image: string;
  systemType: string;
  isDemo: true;
}

export interface Testimonial {
  id: string;
  customerName: string;
  location: string;
  systemSize: string;
  rating: number;
  feedback: string;
  avatarInitials: string;
  isDemo: true;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  route: string;
  highlights: string[];
  badge?: string;
}

export interface WhyChooseFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'Wallet' | 'Wrench' | 'ShieldCheck' | 'Landmark' | 'Headphones';
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: 'MessageSquareText' | 'Compass' | 'HardHat' | 'Activity';
}

export interface TrustStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  description: string;
  isDemo: true;
}

export interface NavChildItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavItem {
  label: string;
  to: string;
  children?: NavChildItem[];
}

export interface SubsidyTier {
  capacityRange: string;
  rateDescription: string;
  maxIllustrativeAmount: string;
}

export interface SubsidyConfig {
  schemeName: string;
  isConfigurablePolicyInfo: true;
  summary: string;
  eligibilityCriteria: string[];
  tiers: SubsidyTier[];
  applicationSteps: string[];
  officialPortalLabel: string;
  officialPortalUrl: string;
  disclaimer: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
  isMock: boolean;
}
