import type { SubsidyConfig } from '../types';

/**
 * Centralized, configurable government solar subsidy information.
 * Marked explicitly as illustrative policy reference — verify with
 * official MNRE / PM Surya Ghar portals before finalizing applications.
 */
export const SUBSIDY_CONFIG: SubsidyConfig = {
  schemeName: 'PM Surya Ghar: Muft Bijli Yojana',
  isConfigurablePolicyInfo: true,
  summary:
    'A central government rooftop solar initiative aimed at helping eligible Indian households reduce monthly electricity expenses by installing grid-connected residential rooftop solar systems through authorized vendors.',
  eligibilityCriteria: [
    'Applicant must be an Indian citizen residing in an owned residential property with a suitable shadow-free rooftop.',
    'The household must have an active residential electricity connection with a local DISCOM.',
    'The household must not have previously availed a central rooftop solar subsidy on the same electricity connection.',
    'Installation must use DCR (Domestic Content Requirement) compliant solar modules and approved inverters.',
  ],
  tiers: [
    {
      capacityRange: 'Up to 2 kW',
      rateDescription: 'Central Financial Assistance (illustrative reference tier per kW)',
      maxIllustrativeAmount: 'Configurable Tier 1 (e.g., ₹30,000 per kW)',
    },
    {
      capacityRange: 'Above 2 kW up to 3 kW',
      rateDescription: 'Additional incentive for the 3rd kW slab (illustrative reference)',
      maxIllustrativeAmount: 'Configurable Tier 2 (e.g., +₹18,000 for 3rd kW)',
    },
    {
      capacityRange: 'Above 3 kW',
      rateDescription: 'Capped at the maximum residential subsidy limit (illustrative reference)',
      maxIllustrativeAmount: 'Configurable Cap (e.g., ₹78,000 total cap)',
    },
  ],
  applicationSteps: [
    'Register on the National Portal with your state, electricity distribution company (DISCOM), and consumer number.',
    'Submit the rooftop solar application and await technical feasibility approval from your DISCOM.',
    'Select an empanelled solar partner like Solar Source to design and install DCR-compliant solar equipment.',
    'Upload installation details and apply for net metering; DISCOM inspects and commissions the bidirectional meter.',
    'Once commissioning is verified on the portal, applicable subsidy is disbursed directly to your bank account.',
  ],
  officialPortalLabel: 'National Portal for Rooftop Solar (pmsuryaghar.gov.in)',
  officialPortalUrl: 'https://pmsuryaghar.gov.in',
  disclaimer:
    'Policy & Subsidy Disclaimer: Subsidy slabs, eligibility rules, state-level top-ups, and disbursement timelines are governed by central and state policies and may change without prior notice. Figures shown here are configurable reference information only. Please verify current eligibility and subsidy rules on official government portals (such as pmsuryaghar.gov.in or mnre.gov.in) and with your local DISCOM.',
};
