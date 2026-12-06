import { CITY_SOLAR_PRESETS, SOLAR_CONFIG } from '../constants/solarConfig';
import type { PropertyType, SolarCalculatorInput, SolarEstimate } from '../types';

/**
 * Rounds recommended capacity to practical 0.5 kW increments
 * (or 1 kW increments for systems >= 10 kW).
 */
function roundSystemCapacity(rawKw: number, minKw: number): number {
  const clamped = Math.max(minKw, rawKw);
  if (clamped >= 10) {
    return Math.round(clamped);
  }
  return Math.max(minKw, Math.round(clamped * 2) / 2);
}

/**
 * Resolves benchmark cost per kW from centralized SOLAR_CONFIG.
 */
function getBenchmarkCostPerKw(capacityKw: number, propertyType: PropertyType): number {
  const pricing = SOLAR_CONFIG.costPerKwByProperty[propertyType];
  if (capacityKw <= pricing.smallTierThresholdKw) {
    return pricing.smallTierCostPerKw;
  }
  if (capacityKw >= pricing.largeTierThresholdKw) {
    return pricing.largeTierCostPerKw;
  }
  return pricing.standardCostPerKw;
}

/**
 * Looks up the city preset, falling back to the generic Indian preset.
 */
export function getCityPreset(cityName: string) {
  return (
    CITY_SOLAR_PRESETS.find((preset) => preset.name === cityName) ??
    CITY_SOLAR_PRESETS[CITY_SOLAR_PRESETS.length - 1]
  );
}

/**
 * Computes illustrative rooftop solar sizing, generation, cost, and savings estimates
 * from centralized configuration parameters.
 */
export function calculateSolarEstimate(input: SolarCalculatorInput): SolarEstimate {
  const safeMonthlyBill = Math.max(
    SOLAR_CONFIG.minMonthlyBill,
    Math.min(SOLAR_CONFIG.maxMonthlyBill, Number.isFinite(input.monthlyBill) ? input.monthlyBill : SOLAR_CONFIG.defaults.monthlyBill)
  );

  const safeTariff = Math.max(
    SOLAR_CONFIG.minTariff,
    Math.min(SOLAR_CONFIG.maxTariff, Number.isFinite(input.tariffPerUnit) ? input.tariffPerUnit : SOLAR_CONFIG.defaults.tariffPerUnit)
  );

  const cityPreset = getCityPreset(input.city);
  const monthlyUnitsConsumed = safeMonthlyBill / safeTariff;
  const targetOffsetUnits = monthlyUnitsConsumed * SOLAR_CONFIG.targetBillOffsetRatio;
  const rawCapacityKw = targetOffsetUnits / cityPreset.monthlyUnitsPerKw;

  const minCapacity = SOLAR_CONFIG.minCapacityKw[input.propertyType];
  const recommendedCapacityKw = roundSystemCapacity(rawCapacityKw, minCapacity);

  const estimatedMonthlyGenerationUnits = Math.round(
    recommendedCapacityKw * cityPreset.monthlyUnitsPerKw
  );

  const rawMonthlyValue = estimatedMonthlyGenerationUnits * safeTariff;
  const estimatedMonthlySavings = Math.round(Math.min(safeMonthlyBill, rawMonthlyValue));
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;

  const costPerKw = getBenchmarkCostPerKw(recommendedCapacityKw, input.propertyType);
  const estimatedInstallationCost = Math.round(recommendedCapacityKw * costPerKw);

  const estimatedPaybackYears = Number(
    (estimatedInstallationCost / Math.max(estimatedAnnualSavings, 1)).toFixed(1)
  );

  const estimatedRoofAreaSqFt = Math.round(
    recommendedCapacityKw * SOLAR_CONFIG.roofAreaSqFtPerKw
  );

  const estimatedCo2OffsetKgPerYear = Math.round(
    estimatedMonthlyGenerationUnits * 12 * SOLAR_CONFIG.co2OffsetKgPerUnit
  );

  return {
    recommendedCapacityKw,
    estimatedMonthlyGenerationUnits,
    estimatedMonthlySavings,
    estimatedAnnualSavings,
    estimatedInstallationCost,
    estimatedPaybackYears,
    estimatedRoofAreaSqFt,
    estimatedCo2OffsetKgPerYear,
  };
}
