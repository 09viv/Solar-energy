import {
  Headphones,
  Landmark,
  ShieldCheck,
  Wallet,
  Wrench,
} from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../../data/features';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../ui/Card';

const iconMap = {
  Wallet,
  Wrench,
  ShieldCheck,
  Landmark,
  Headphones,
} as const;

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="py-20 lg:py-24 bg-white border-b border-brand-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Solar Source"
          title="Why Choose Solar Source?"
          description="Thoughtfully engineered solar installations built for long-term generation reliability, clean rooftop aesthetics, and transparent guidance from day one."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {WHY_CHOOSE_FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.iconName];
            return (
              <Card
                key={feature.id}
                hoverable
                className="p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-brand-green-light text-brand-green flex items-center justify-center group-hover:bg-brand-green group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold text-brand-muted/60 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-dark leading-snug mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-brand-border/60">
                  <span className="block h-1 w-8 rounded-full bg-brand-yellow group-hover:w-14 transition-all duration-300" />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
