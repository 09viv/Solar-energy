import { Activity, Compass, HardHat, MessageSquareText } from 'lucide-react';
import { INSTALLATION_PROCESS_STEPS } from '../../data/processSteps';
import { SectionHeader } from '../common/SectionHeader';

const stepIconMap = {
  MessageSquareText,
  Compass,
  HardHat,
  Activity,
} as const;

export function InstallationProcessSection() {
  return (
    <section id="how-it-works" className="py-20 lg:py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Simple 4-Step Journey"
          title="How Solar Installation Works"
          description="We handle the engineering, documentation, installation, and commissioning so switching to solar feels effortless."
        />

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting Line */}
          <div
            className="absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-brand-green via-brand-yellow to-brand-green"
            aria-hidden="true"
          />

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {INSTALLATION_PROCESS_STEPS.map((step) => {
              const Icon = stepIconMap[step.iconName];
              return (
                <div
                  key={step.stepNumber}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="relative mb-6">
                    <div className="w-24 h-24 rounded-3xl bg-white border-2 border-brand-green/20 shadow-card flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white group-hover:border-brand-green transition-all duration-300">
                      <Icon className="w-9 h-9" aria-hidden="true" />
                    </div>
                    <span className="absolute -top-2.5 -right-2.5 w-8 h-8 rounded-full bg-brand-yellow text-brand-dark font-extrabold text-sm flex items-center justify-center shadow-sm border-2 border-white">
                      {step.stepNumber}
                    </span>
                  </div>

                  <div className="bg-white rounded-2xl border border-brand-border/80 p-6 shadow-card h-full w-full">
                    <h3 className="text-lg font-bold text-brand-dark mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-8 space-y-6 before:content-[''] before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-0.5 before:bg-brand-green/25">
          {INSTALLATION_PROCESS_STEPS.map((step) => {
            const Icon = stepIconMap[step.iconName];
            return (
              <div key={step.stepNumber} className="relative">
                <span className="absolute -left-8 top-5 w-8 h-8 rounded-full bg-brand-green text-white font-bold text-sm flex items-center justify-center ring-4 ring-brand-bg shadow-sm">
                  {step.stepNumber}
                </span>
                <div className="bg-white rounded-2xl border border-brand-border p-5 shadow-card flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-brand-dark">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
