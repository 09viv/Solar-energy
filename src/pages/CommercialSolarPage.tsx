import { Building2, CheckCircle2, Factory, TrendingUp } from 'lucide-react';
import { solarImages } from '../assets/images';
import { SolarCalculator } from '../components/calculator/SolarCalculator';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface CommercialSolarPageProps {
  onOpenQuote: (source?: string) => void;
}

export function CommercialSolarPage({ onOpenQuote }: CommercialSolarPageProps) {
  useDocumentTitle(
    'Commercial & Industrial Solar | Solar Source',
    'High-ROI commercial and industrial rooftop solar plants engineered for offices, hospitals, warehouses, and factories.'
  );

  return (
    <>
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="green">
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Commercial Solar Solutions</span>
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight leading-tight">
              Turn Daytime Operations Into{' '}
              <span className="text-brand-green">Predictable Energy Savings</span>
            </h1>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              Commercial electricity tariffs peak right when sunlight is
              strongest. Solar Source helps corporate campuses, hospitals,
              hotels, schools, and retail facilities lock in lower operating
              costs for decades.
            </p>
            <ul className="space-y-2.5 text-sm sm:text-base text-brand-text">
              {[
                'Direct daytime offset aligned with 9 AM – 5 PM business hours',
                'Potential accelerated depreciation tax benefits as per applicable norms',
                'Smart string monitoring and safety-compliant AC/DC protection',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-brand-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onOpenQuote('commercial-hero')}
            >
              Request Commercial Proposal
            </Button>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-elevated border border-brand-border">
              <img
                src={solarImages.solutionCommercial}
                alt="Commercial office building rooftop equipped with solar panels"
                className="w-full h-[360px] sm:h-[430px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Solar Solutions */}
      <section
        id="industrial-solar"
        className="py-20 bg-brand-bg scroll-mt-24 border-b border-brand-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden shadow-card border border-brand-border">
              <img
                src={solarImages.solutionIndustrial}
                alt="Industrial factory metal roof with large-scale solar array"
                loading="lazy"
                className="w-full h-[360px] object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <Badge variant="yellow">
              <Factory className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Industrial Solar Solutions</span>
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
              Engineered for Factories, Warehouses &amp; Cold Chains
            </h2>
            <p className="text-brand-muted leading-relaxed">
              Industrial sheds offer expansive unshaded roof areas ideal for
              high-capacity solar generation. We deploy non-penetrating
              standing-seam and trapezoidal roof clamps to protect roof
              integrity while maximizing kilowatt output.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-1">
              <Card className="p-4 space-y-1">
                <p className="text-xs font-bold uppercase text-brand-green">
                  Roof Safety
                </p>
                <p className="text-sm font-semibold text-brand-dark">
                  Non-penetrating clamp engineering
                </p>
              </Card>
              <Card className="p-4 space-y-1">
                <p className="text-xs font-bold uppercase text-brand-green flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Scale</span>
                </p>
                <p className="text-sm font-semibold text-brand-dark">
                  25 kW to MW-scale rooftop plants
                </p>
              </Card>
            </div>
            <Button
              variant="primary"
              onClick={() => onOpenQuote('industrial-solar')}
            >
              Book Industrial Energy Assessment
            </Button>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <Badge variant="green">Commercial Estimator</Badge>
            <h2 className="text-3xl font-extrabold text-brand-dark">
              Estimate Commercial Solar ROI
            </h2>
          </div>
          <SolarCalculator onBookConsultation={() => onOpenQuote('commercial-calc')} />
        </div>
      </section>

      <FinalCtaSection onOpenQuote={() => onOpenQuote('commercial-final-cta')} />
    </>
  );
}
