import { SolarCalculator } from '../calculator/SolarCalculator';
import { SectionHeader } from '../common/SectionHeader';

interface CalculatorSectionProps {
  onBookConsultation: () => void;
}

export function CalculatorSection({
  onBookConsultation,
}: CalculatorSectionProps) {
  return (
    <section
      id="solar-calculator"
      className="py-20 lg:py-24 bg-white border-y border-brand-border/70 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Savings Estimator"
          title="Solar Savings Calculator"
          description="Estimate your ideal solar capacity, monthly electricity generation, potential bill savings, and indicative payback timeline in seconds."
        />

        <SolarCalculator onBookConsultation={onBookConsultation} />
      </div>
    </section>
  );
}
