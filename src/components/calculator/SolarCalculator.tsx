import { useEffect, useState } from 'react';
import { Building2, Home, MapPin, RotateCcw } from 'lucide-react';
import { CITY_SOLAR_PRESETS, SOLAR_CONFIG } from '../../constants/solarConfig';
import { getSolarEstimate } from '../../services/solarService';
import type { PropertyType, SolarCalculatorInput, SolarEstimate } from '../../types';
import { formatINR } from '../../utils/formatters';
import { calculateSolarEstimate, getCityPreset } from '../../utils/solarCalculator';
import { Select } from '../ui/Select';
import { CalculatorResults } from './CalculatorResults';

interface SolarCalculatorProps {
  onBookConsultation: () => void;
}

export function SolarCalculator({ onBookConsultation }: SolarCalculatorProps) {
  const [inputs, setInputs] = useState<SolarCalculatorInput>(
    SOLAR_CONFIG.defaults
  );
  const [estimate, setEstimate] = useState<SolarEstimate>(() =>
    calculateSolarEstimate(SOLAR_CONFIG.defaults)
  );

  useEffect(() => {
    let active = true;
    getSolarEstimate(inputs).then((response) => {
      if (active && response.success) {
        setEstimate(response.data);
      }
    });
    return () => {
      active = false;
    };
  }, [inputs]);

  const handleCityChange = (cityName: string) => {
    const preset = getCityPreset(cityName);
    setInputs((prev) => ({
      ...prev,
      city: cityName,
      tariffPerUnit: preset.defaultTariffPerUnit,
    }));
  };

  const handlePropertyTypeChange = (propertyType: PropertyType) => {
    setInputs((prev) => ({
      ...prev,
      propertyType,
      monthlyBill:
        propertyType === 'Commercial' && prev.monthlyBill < 15000
          ? 25000
          : propertyType === 'Residential' && prev.monthlyBill > 50000
          ? 5000
          : prev.monthlyBill,
    }));
  };

  const handleReset = () => {
    setInputs(SOLAR_CONFIG.defaults);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      {/* Input Controls Panel */}
      <div className="lg:col-span-6 bg-white rounded-3xl border border-brand-border shadow-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-brand-dark">
                Configure Your Energy Profile
              </h3>
              <p className="text-sm text-brand-muted mt-0.5">
                Adjust sliders or enter values for instant estimates.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green hover:text-brand-green-dark px-3 py-1.5 rounded-lg bg-brand-green-light/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          {/* Property Type Toggle */}
          <div className="space-y-2">
            <span className="block text-sm font-medium text-brand-text">
              Property Type
            </span>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  { type: 'Residential', icon: Home, sub: 'Homes & Villas' },
                  { type: 'Commercial', icon: Building2, sub: 'Offices & Factories' },
                ] as const
              ).map(({ type, icon: Icon, sub }) => {
                const selected = inputs.propertyType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handlePropertyTypeChange(type)}
                    aria-pressed={selected}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green ${
                      selected
                        ? 'border-brand-green bg-brand-green-light/70 shadow-sm'
                        : 'border-brand-border bg-brand-bg/50 hover:border-brand-green/40'
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        selected
                          ? 'bg-brand-green text-white'
                          : 'bg-white text-brand-muted border border-brand-border'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-brand-dark">
                        {type}
                      </span>
                      <span className="block text-xs text-brand-muted">
                        {sub}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Monthly Electricity Bill */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="calc-monthly-bill"
                className="text-sm font-medium text-brand-text"
              >
                Average Monthly Electricity Bill (₹)
              </label>
              <div className="relative w-36">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-brand-muted">
                  ₹
                </span>
                <input
                  id="calc-monthly-bill"
                  type="number"
                  min={SOLAR_CONFIG.minMonthlyBill}
                  max={SOLAR_CONFIG.maxMonthlyBill}
                  step={SOLAR_CONFIG.billStep}
                  value={inputs.monthlyBill}
                  onChange={(e) =>
                    setInputs((prev) => ({
                      ...prev,
                      monthlyBill: Number(e.target.value) || SOLAR_CONFIG.minMonthlyBill,
                    }))
                  }
                  className="w-full rounded-xl border border-brand-border pl-7 pr-3 py-1.5 text-right text-sm font-bold text-brand-dark tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-green/25 focus:border-brand-green"
                />
              </div>
            </div>
            <input
              type="range"
              aria-label="Average monthly electricity bill slider"
              min={SOLAR_CONFIG.minMonthlyBill}
              max={inputs.propertyType === 'Commercial' ? 250000 : 50000}
              step={SOLAR_CONFIG.billStep}
              value={Math.min(
                inputs.monthlyBill,
                inputs.propertyType === 'Commercial' ? 250000 : 50000
              )}
              onChange={(e) =>
                setInputs((prev) => ({
                  ...prev,
                  monthlyBill: Number(e.target.value),
                }))
              }
              className="w-full solar-range"
            />
            <div className="flex justify-between text-xs text-brand-muted tabular-nums">
              <span>{formatINR(SOLAR_CONFIG.minMonthlyBill)}</span>
              <span>
                {formatINR(inputs.propertyType === 'Commercial' ? 250000 : 50000)}
              </span>
            </div>
          </div>

          {/* City & Tariff Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Select
                label="City / Location"
                id="calc-city"
                value={inputs.city}
                onChange={(e) => handleCityChange(e.target.value)}
                options={CITY_SOLAR_PRESETS.map((city) => ({
                  value: city.name,
                  label: `${city.name} (${city.state})`,
                }))}
              />
              <p className="mt-1.5 flex items-center gap-1 text-[11px] text-brand-muted">
                <MapPin className="w-3 h-3 text-brand-green" aria-hidden="true" />
                <span>Adjusts typical solar yield & tariff preset</span>
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="calc-tariff"
                  className="text-sm font-medium text-brand-text"
                >
                  Electricity Tariff (₹/unit)
                </label>
                <span className="text-sm font-bold text-brand-green tabular-nums">
                  ₹{inputs.tariffPerUnit.toFixed(1)}
                </span>
              </div>
              <input
                id="calc-tariff"
                type="number"
                min={SOLAR_CONFIG.minTariff}
                max={SOLAR_CONFIG.maxTariff}
                step={SOLAR_CONFIG.tariffStep}
                value={inputs.tariffPerUnit}
                onChange={(e) =>
                  setInputs((prev) => ({
                    ...prev,
                    tariffPerUnit:
                      Number(e.target.value) || SOLAR_CONFIG.defaults.tariffPerUnit,
                  }))
                }
                className="w-full rounded-xl border border-brand-border px-3.5 py-2.5 text-sm font-semibold text-brand-dark tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-green/25 focus:border-brand-green"
              />
              <input
                type="range"
                aria-label="Electricity tariff per unit slider"
                min={SOLAR_CONFIG.minTariff}
                max={SOLAR_CONFIG.maxTariff}
                step={SOLAR_CONFIG.tariffStep}
                value={inputs.tariffPerUnit}
                onChange={(e) =>
                  setInputs((prev) => ({
                    ...prev,
                    tariffPerUnit: Number(e.target.value),
                  }))
                }
                className="w-full solar-range mt-2"
              />
            </div>
          </div>
        </div>

        {/* Helpful Context Tip */}
        <div className="rounded-2xl bg-brand-bg border border-brand-border p-4 text-xs text-brand-muted leading-relaxed">
          <strong className="text-brand-dark">How this estimate works:</strong>{' '}
          Using centralized solar sizing presets (~{getCityPreset(inputs.city).monthlyUnitsPerKw}{' '}
          units/kW/month for {inputs.city}), we size a practical{' '}
          {inputs.propertyType.toLowerCase()} system to offset ~90% of your
          current electricity consumption.
        </div>
      </div>

      {/* Results Summary Panel */}
      <div className="lg:col-span-6">
        <CalculatorResults
          estimate={estimate}
          monthlyBill={inputs.monthlyBill}
          onBookConsultation={onBookConsultation}
        />
      </div>
    </div>
  );
}
