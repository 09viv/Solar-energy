import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Headphones,
  ShieldCheck,
  Sun,
  Wrench,
} from 'lucide-react';
import { solarImages } from '../../assets/images';
import { scrollToElementById } from '../../utils/scroll';
import { ConsultationForm } from '../forms/ConsultationForm';
import { Button } from '../ui/Button';

interface HeroSectionProps {
  onOpenQuote: () => void;
}

const TRUST_INDICATORS = [
  { label: 'Affordable Solar Solutions', icon: ShieldCheck },
  { label: 'Expert Installation', icon: Wrench },
  { label: 'Reliable After-Sales Support', icon: Headphones },
] as const;

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  return (
    <section
      aria-label="Hero"
      className="relative min-h-[760px] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-brand-dark"
    >
      {/* Background Hero Image */}
      <img
        src={solarImages.heroSolarHome}
        alt="Modern Indian residence with neatly installed rooftop solar panels in warm sunlight"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Directional Brand Dark-Green Gradient Overlay for Crisp Contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/55"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-brand-dark/40"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 text-white space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-brand-yellow">
              <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Engineered Rooftop Solar for Indian Homes &amp; Businesses</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-white">
              Power Your Future With{' '}
              <span className="text-brand-yellow">Clean Solar Energy</span>
            </h1>

            <p className="text-base sm:text-xl text-white/85 leading-relaxed max-w-2xl">
              Reduce your electricity bills, embrace renewable energy, and take
              control of your power with Solar Source.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-1">
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<Calculator className="w-5 h-5" aria-hidden="true" />}
                onClick={() => scrollToElementById('solar-calculator')}
              >
                Calculate Your Savings
              </Button>
              <Button
                variant="outlineLight"
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" aria-hidden="true" />}
                onClick={onOpenQuote}
              >
                Get Free Consultation
              </Button>
            </div>

            {/* Three Trust Indicators */}
            <div className="pt-4 border-t border-white/15">
              <ul className="grid sm:grid-cols-3 gap-4">
                {TRUST_INDICATORS.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2.5 text-sm font-medium text-white/95"
                  >
                    <span className="w-8 h-8 rounded-lg bg-brand-green/80 border border-white/15 flex items-center justify-center shrink-0 text-brand-yellow">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Floating Consultation Card */}
          <div className="lg:col-span-5">
            <div
              id="hero-consultation-card"
              className="bg-white rounded-3xl shadow-elevated border border-white/40 p-6 sm:p-8"
            >
              <div className="mb-5 pb-4 border-b border-brand-border">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-green">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Free Rooftop Assessment
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-brand-yellow/30 text-brand-dark">
                    2-Min Request
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-brand-dark mt-2">
                  Book Your Solar Consultation
                </h2>
                <p className="text-sm text-brand-muted mt-1">
                  Get a tailored system capacity &amp; savings overview for your roof.
                </p>
              </div>

              <ConsultationForm source="hero-floating-card" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
