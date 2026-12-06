import { ArrowRight, PhoneCall, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';

interface FinalCtaSectionProps {
  onOpenQuote: () => void;
}

export function FinalCtaSection({ onOpenQuote }: FinalCtaSectionProps) {
  const navigate = useNavigate();

  return (
    <section
      aria-label="Call to Action"
      className="py-16 lg:py-20 bg-white border-t border-brand-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-brand-green via-brand-green-dark to-brand-dark text-white px-6 py-12 sm:px-12 sm:py-16 overflow-hidden shadow-elevated">
          {/* Subtle Solar Arcs */}
          <div
            className="absolute -right-24 -top-24 w-80 h-80 rounded-full border-[32px] border-brand-yellow/10 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -left-16 -bottom-24 w-64 h-64 rounded-full bg-brand-yellow/10 blur-2xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-brand-yellow">
              <Sun className="w-4 h-4" aria-hidden="true" />
              <span>Start Your Clean Energy Transition</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Ready to Switch to Solar?
            </h2>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto">
              Start saving on electricity bills and build a cleaner, more
              sustainable future with Solar Source.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Button
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" aria-hidden="true" />}
                onClick={onOpenQuote}
                className="w-full sm:w-auto"
              >
                Get a Free Quote
              </Button>
              <Button
                variant="outlineLight"
                size="lg"
                leftIcon={<PhoneCall className="w-4 h-4" aria-hidden="true" />}
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto"
              >
                Talk to Our Expert
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
