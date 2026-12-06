import { Award, CheckCircle2, Compass, ShieldCheck, Sun } from 'lucide-react';
import { solarImages } from '../assets/images';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { TrustStatsSection } from '../components/sections/TrustStatsSection';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface AboutPageProps {
  onOpenQuote: (source?: string) => void;
}

const CORE_VALUES = [
  {
    title: 'Engineering First',
    description:
      'Every rooftop is evaluated for structural safety, wind load resilience, and shadow-free yield before a single panel is mounted.',
    icon: Compass,
  },
  {
    title: 'Transparent Guidance',
    description:
      'Clear capacity recommendations, realistic generation estimates, and honest policy explanations with zero hidden surprises.',
    icon: ShieldCheck,
  },
  {
    title: 'Lifecycle Accountability',
    description:
      'From initial consultation and net metering to routine maintenance check-ups, our support continues long after activation.',
    icon: Award,
  },
];

export function AboutPage({ onOpenQuote }: AboutPageProps) {
  useDocumentTitle(
    'About Us | Solar Source',
    'Learn about Solar Source—our mission to make clean, engineered rooftop solar accessible across India.'
  );

  return (
    <>
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <Badge variant="green">About Solar Source</Badge>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight leading-tight">
                Making Clean Solar Energy{' '}
                <span className="text-brand-green">Simple &amp; Dependable</span>
              </h1>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
                Solar Source was created with a clear purpose: to help Indian
                homeowners, residential societies, and businesses transition to
                solar power with engineering rigor, clean aesthetics, and
                dependable long-term service.
              </p>

              <ul className="space-y-3">
                {[
                  'Custom-designed rooftop structures built for Indian monsoons and heat',
                  'End-to-end assistance with DISCOM net metering and subsidy workflows',
                  'Tier-1 monocrystalline solar modules and reliable safety switchgear',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-brand-text"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-brand-green shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => onOpenQuote('about-page')}
                >
                  Schedule a Free Consultation
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-brand-border">
                <img
                  src={solarImages.aboutEngineers}
                  alt="Solar engineers inspecting a rooftop photovoltaic installation"
                  className="w-full h-[360px] sm:h-[440px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-brand-dark/90 backdrop-blur-md text-white p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-yellow text-brand-dark flex items-center justify-center shrink-0">
                    <Sun className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs sm:text-sm text-white/90">
                    Dedicated site engineering, clean execution, and thorough
                    commissioning inspections across every installation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <Badge variant="green">Our Principles</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
              How We Approach Every Rooftop
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CORE_VALUES.map(({ title, description, icon: Icon }) => (
              <Card key={title} hoverable className="p-7 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-green-light text-brand-green flex items-center justify-center">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-brand-dark">{title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <TrustStatsSection />
      <FinalCtaSection onOpenQuote={() => onOpenQuote('about-final-cta')} />
    </>
  );
}
