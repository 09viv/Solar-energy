import {
  CalendarClock,
  IndianRupee,
  Leaf,
  Maximize2,
  Sun,
  TrendingUp,
  Zap,
} from 'lucide-react';
import type { SolarEstimate } from '../../types';
import { formatIndianNumber, formatINR } from '../../utils/formatters';
import { Button } from '../ui/Button';

interface CalculatorResultsProps {
  estimate: SolarEstimate;
  monthlyBill: number;
  onBookConsultation: () => void;
}

export function CalculatorResults({
  estimate,
  monthlyBill,
  onBookConsultation,
}: CalculatorResultsProps) {
  const billOffsetPercent = Math.min(
    100,
    Math.round((estimate.estimatedMonthlySavings / Math.max(monthlyBill, 1)) * 100)
  );

  return (
    <div className="bg-brand-dark text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-elevated border border-white/10 relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div
        className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-brand-green/35 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-brand-yellow/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-yellow">
              Instant Estimate Summary
            </p>
            <h3 className="text-xl sm:text-2xl font-bold mt-1">
              Your Recommended Solar Setup
            </h3>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-brand-green/60 border border-brand-yellow/30 text-right">
            <span className="block text-[11px] uppercase tracking-wider text-white/80">
              Recommended Capacity (Est.)
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-brand-yellow tabular-nums">
              {estimate.recommendedCapacityKw} kW
            </span>
          </div>
        </div>

        {/* Visual Bill Offset Summary Bar */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-white/80 font-medium">
              Estimated Monthly Bill Offset
            </span>
            <span className="font-bold text-brand-yellow tabular-nums">
              ~{billOffsetPercent}% covered by solar
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-green to-brand-yellow transition-all duration-500"
              style={{ width: `${billOffsetPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-white/65">
            <span>Est. Monthly Savings: {formatINR(estimate.estimatedMonthlySavings)}</span>
            <span>Current Bill: {formatINR(monthlyBill)}</span>
          </div>
        </div>

        {/* Key Estimate Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs text-white/75 mb-1">
              <Zap className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
              <span>Est. Monthly Generation</span>
            </div>
            <p className="text-xl font-bold tabular-nums">
              {formatIndianNumber(estimate.estimatedMonthlyGenerationUnits)} units
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs text-white/75 mb-1">
              <IndianRupee className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
              <span>Est. Monthly Savings</span>
            </div>
            <p className="text-xl font-bold text-brand-yellow tabular-nums">
              {formatINR(estimate.estimatedMonthlySavings)}
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs text-white/75 mb-1">
              <TrendingUp className="w-4 h-4 text-emerald-300" aria-hidden="true" />
              <span>Est. Annual Savings</span>
            </div>
            <p className="text-xl font-bold text-emerald-300 tabular-nums">
              {formatINR(estimate.estimatedAnnualSavings)}
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs text-white/75 mb-1">
              <Sun className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
              <span>Est. Installation Cost</span>
            </div>
            <p className="text-xl font-bold tabular-nums">
              {formatINR(estimate.estimatedInstallationCost)}
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:col-span-2 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-white/75 mb-1">
                <CalendarClock className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
                <span>Est. Payback Period</span>
              </div>
              <p className="text-xl font-bold tabular-nums">
                ~{estimate.estimatedPaybackYears} Years
              </p>
            </div>
            <div className="flex items-center gap-5 text-xs text-white/75">
              <div className="flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-brand-yellow" aria-hidden="true" />
                <span>~{formatIndianNumber(estimate.estimatedRoofAreaSqFt)} sq.ft roof</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                <span>
                  ~{formatIndianNumber(estimate.estimatedCo2OffsetKgPerYear)} kg CO₂/yr
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-6 pt-5 border-t border-white/10 space-y-3">
        <Button
          variant="secondary"
          size="lg"
          fullWidth
          onClick={onBookConsultation}
        >
          Get Personalized Rooftop Assessment
        </Button>
        <p className="text-[11px] leading-relaxed text-white/65">
          *Estimate Notice: All capacities, energy generation, savings, costs, and
          payback figures shown above are indicative estimates only. Actual values
          depend on city irradiance, roof shading/conditions, sanctioned load,
          consumption pattern, DISCOM tariff slabs, applicable subsidies, and final
          system pricing.
        </p>
      </div>
    </div>
  );
}
