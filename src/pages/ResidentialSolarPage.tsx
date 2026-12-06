import { BatteryCharging, Building, CheckCircle2, Home, PlugZap } from 'lucide-react';
import { solarImages } from '../assets/images';
import { SolarCalculator } from '../components/calculator/SolarCalculator';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface ResidentialSolarPageProps {
  onOpenQuote: (source?: string) => void;
}

export function ResidentialSolarPage({ onOpenQuote }: ResidentialSolarPageProps) {
  useDocumentTitle(
    'Residential Solar Solutions | Solar Source',
    'Rooftop solar systems for Indian homes, villas, and housing societies. Explore on-grid, off-grid, and subsidy-ready setups.'
  );

  return (
    <>
      {/* Hero Banner */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="green">
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Residential Rooftop Solar</span>
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight leading-tight">
              Clean, Reliable Power Built for{' '}
              <span className="text-brand-green">Indian Homes</span>
            </h1>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              Turn your sunlit terrace into a long-term energy asset. Solar
              Source designs flush and elevated pergola rooftop systems that
              protect waterproofing, keep your terrace usable, and cut monthly
              electricity bills.
            </p>
            <ul className="space-y-2.5 text-sm sm:text-base text-brand-text">
              {[
                'Tailored 1 kW to 15+ kW residential system sizing',
                'DCR-compliant hardware options eligible for subsidy schemes',
                'Weatherproof cabling, earthing, and surge protection',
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
            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => onOpenQuote('residential-hero')}
              >
                Get Free Home Quote
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-elevated border border-brand-border">
              <img
                src={solarImages.solutionResidential}
                alt="Elevated residential rooftop solar pergola on an Indian terrace"
                className="w-full h-[360px] sm:h-[430px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Housing Society Section */}
      <section
        id="housing-society"
        className="py-20 bg-brand-bg scroll-mt-24 border-b border-brand-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden shadow-card border border-brand-border">
              <img
                src={solarImages.solutionSociety}
                alt="Indian apartment housing society equipped with rooftop solar arrays"
                loading="lazy"
                className="w-full h-[340px] object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <Badge variant="yellow">
              <Building className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Housing Society Solar</span>
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
              Lower Common-Area Maintenance for Apartment Communities
            </h2>
            <p className="text-brand-muted leading-relaxed">
              Housing societies spend heavily every month on elevators, water
              pumps, STP plants, and common lighting. Solar Source helps RWAs
              engineer multi-tower rooftop plants with clear payback projections
              for committee approval.
            </p>
            <Button
              variant="primary"
              onClick={() => onOpenQuote('housing-society')}
            >
              Request Society Site Audit
            </Button>
          </div>
        </div>
      </section>

      {/* On-Grid vs Off-Grid Systems */}
      <section id="system-types" className="py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <Badge variant="green">System Configurations</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
              On-Grid &amp; Off-Grid Solar Systems
            </h2>
            <p className="text-brand-muted">
              Choose the architecture that matches your local power reliability
              and energy goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card id="on-grid" className="overflow-hidden flex flex-col scroll-mt-28">
              <img
                src={solarImages.solutionOngrid}
                alt="On-grid rooftop solar panels and grid-tie inverter"
                loading="lazy"
                className="w-full h-60 object-cover"
              />
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-brand-green font-bold text-sm">
                    <PlugZap className="w-4 h-4" aria-hidden="true" />
                    <span>Net-Metered Grid Connection</span>
                  </div>
                  <h3 className="text-2xl font-bold text-brand-dark">
                    On-Grid Solar Systems
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Ideal for urban homes with stable grid supply. Surplus
                    daytime solar power is exported to your DISCOM via net
                    metering to offset evening consumption without battery
                    maintenance.
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => onOpenQuote('ongrid-residential')}
                >
                  Enquire About On-Grid
                </Button>
              </div>
            </Card>

            <Card id="off-grid" className="overflow-hidden flex flex-col scroll-mt-28">
              <img
                src={solarImages.solutionOffgrid}
                alt="Off-grid solar battery storage and hybrid inverter"
                loading="lazy"
                className="w-full h-60 object-cover"
              />
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-brand-green font-bold text-sm">
                    <BatteryCharging className="w-4 h-4" aria-hidden="true" />
                    <span>Battery-Backed Independence</span>
                  </div>
                  <h3 className="text-2xl font-bold text-brand-dark">
                    Off-Grid &amp; Hybrid Solar Systems
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Designed for farmhouses, semi-urban belts, or properties
                    experiencing frequent power cuts. Store daytime solar power
                    in high-efficiency batteries for round-the-clock backup.
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => onOpenQuote('offgrid-residential')}
                >
                  Enquire About Off-Grid
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Embedded Residential Savings Calculator */}
      <section className="py-20 bg-brand-bg border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <Badge variant="green">Estimate Savings</Badge>
            <h2 className="text-3xl font-extrabold text-brand-dark">
              Calculate Your Home Solar Savings
            </h2>
          </div>
          <SolarCalculator onBookConsultation={() => onOpenQuote('residential-calc')} />
        </div>
      </section>

      <FinalCtaSection onOpenQuote={() => onOpenQuote('residential-final-cta')} />
    </>
  );
}
