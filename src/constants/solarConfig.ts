import type { PropertyType, SolarCalculatorInput } from '../types';

export interface CitySolarPreset {
  name: string;
  state: string;
  defaultTariffPerUnit: number;
  /** Average monthly generation (kWh / units) per 1 kW of installed solar capacity */
  monthlyUnitsPerKw: number;
}

export const CITY_SOLAR_PRESETS: CitySolarPreset[] = [
  { name: 'Pune', state: 'Maharashtra', defaultTariffPerUnit: 9.5, monthlyUnitsPerKw: 122 },
  { name: 'Mumbai', state: 'Maharashtra', defaultTariffPerUnit: 10.5, monthlyUnitsPerKw: 118 },
  { name: 'Bengaluru', state: 'Karnataka', defaultTariffPerUnit: 8.5, monthlyUnitsPerKw: 125 },
  { name: 'Delhi NCR', state: 'Delhi / Haryana', defaultTariffPerUnit: 8.0, monthlyUnitsPerKw: 120 },
  { name: 'Ahmedabad', state: 'Gujarat', defaultTariffPerUnit: 7.5, monthlyUnitsPerKw: 132 },
  { name: 'Jaipur', state: 'Rajasthan', defaultTariffPerUnit: 8.2, monthlyUnitsPerKw: 135 },
  { name: 'Hyderabad', state: 'Telangana', defaultTariffPerUnit: 8.8, monthlyUnitsPerKw: 126 },
  { name: 'Chennai', state: 'Tamil Nadu', defaultTariffPerUnit: 8.4, monthlyUnitsPerKw: 124 },
  { name: 'Nagpur', state: 'Maharashtra', defaultTariffPerUnit: 9.5, monthlyUnitsPerKw: 128 },
  { name: 'Other Indian City', state: 'India', defaultTariffPerUnit: 8.5, monthlyUnitsPerKw: 120 },
];

/**
 * Centralized pricing and technical sizing assumptions.
 * Update these values in one place (or load from backend API later)
 * without modifying any UI component code.
 */
export const SOLAR_CONFIG = {
  brandName: 'Solar Source',
  currencySymbol: '₹',
  minMonthlyBill: 1000,
  maxMonthlyBill: 250000,
  billStep: 500,
  minTariff: 4,
  maxTariff: 18,
  tariffStep: 0.5,
  roofAreaSqFtPerKw: 90,
  co2OffsetKgPerUnit: 0.82,
  /** Illustrative benchmark installation cost per kW before any subsidies (INR) */
  costPerKwByProperty: {
    Residential: {
      smallTierThresholdKw: 3,
      smallTierCostPerKw: 65000,
      standardCostPerKw: 58000,
      largeTierThresholdKw: 10,
      largeTierCostPerKw: 53000,
    },
    Commercial: {
      smallTierThresholdKw: 10,
      smallTierCostPerKw: 54000,
      standardCostPerKw: 49000,
      largeTierThresholdKw: 50,
      largeTierCostPerKw: 45000,
    },
  } satisfies Record<
    PropertyType,
    {
      smallTierThresholdKw: number;
      smallTierCostPerKw: number;
      standardCostPerKw: number;
      largeTierThresholdKw: number;
      largeTierCostPerKw: number;
    }
  >,
  /** Minimum recommended system sizes by property segment */
  minCapacityKw: {
    Residential: 1,
    Commercial: 3,
  } satisfies Record<PropertyType, number>,
  /** Target offset ratio to size system sensibly without over-sizing */
  targetBillOffsetRatio: 0.9,
  defaults: {
    monthlyBill: 5000,
    tariffPerUnit: 9.5,
    city: 'Pune',
    propertyType: 'Residential',
  } satisfies SolarCalculatorInput,
} as const;
