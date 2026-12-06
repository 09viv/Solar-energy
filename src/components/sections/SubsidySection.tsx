import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Landmark,
} from 'lucide-react';
import { SUBSIDY_CONFIG } from '../../constants/subsidyConfig';
import { EligibilityModal } from '../common/EligibilityModal';
import { SectionHeader } from '../common/SectionHeader';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface SubsidySectionProps {
  onBookConsultation: () => void;
}

export function SubsidySection({ onBookConsultation }: SubsidySectionProps) {
  const [eligibilityOpen, setEligibilityOpen] = useState(false);

  return (
    <section
      id="government-subsidy"
      className="py-20 lg:py-24 bg-white border-t border-brand-border/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Policy & Financial Assistance"
          title="Government Rooftop Solar Subsidy Guide"
          description={SUBSIDY_CONFIG.summary}
          extra={<Badge variant="demo">Configurable Policy Reference</Badge>}
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Scheme Overview, Eligibility & Tiers */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-brand-bg border border-brand-border p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-brand-green text-white flex items-center justify-center shrink-0">
                    <Landmark className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                      National Residential Initiative
                    </p>
                    <h3 className="text-xl font-bold text-brand-dark">
                      {SUBSIDY_CONFIG.schemeName}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Configurable Subsidy Reference Tiers */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-brand-dark">
                  Indicative Subsidy Structure (Configurable)
                </h4>
                <div className="grid sm:grid-cols-3 gap-3.5">
                  {SUBSIDY_CONFIG.tiers.map((tier) => (
                    <div
                      key={tier.capacityRange}
                      className="rounded-2xl bg-white border border-brand-border p-4 space-y-1.5"
                    >
                      <span className="inline-block text-xs font-bold text-brand-green bg-brand-green-light px-2.5 py-0.5 rounded-full">
                        {tier.capacityRange}
                      </span>
                      <p className="text-sm font-bold text-brand-dark pt-1">
                        {tier.maxIllustrativeAmount}
                      </p>
                      <p className="text-xs text-brand-muted leading-snug">
                        {tier.rateDescription}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Basic Eligibility Overview */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-bold uppercase tracking-wider text-brand-dark">
                  Basic Eligibility Overview
                </h4>
                <ul className="space-y-2.5">
                  {SUBSIDY_CONFIG.eligibilityCriteria.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-brand-text"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-brand-green shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Official Verification Disclaimer */}
            <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-4 sm:p-5 flex items-start gap-3">
              <AlertCircle
                className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1.5 text-xs text-amber-950 leading-relaxed">
                <p>{SUBSIDY_CONFIG.disclaimer}</p>
                <a
                  href={SUBSIDY_CONFIG.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-brand-green hover:underline"
                >
                  <span>Visit {SUBSIDY_CONFIG.officialPortalLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Application Process & How Solar Source Assists */}
          <div className="lg:col-span-5 bg-brand-dark text-white rounded-3xl p-6 sm:p-8 shadow-elevated space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-yellow">
                End-to-End Guidance
              </span>
              <h3 className="text-2xl font-bold mt-1">
                Application Process &amp; Our Support
              </h3>
              <p className="text-sm text-white/75 mt-2 leading-relaxed">
                Solar Source assists homeowners at every stage—from portal
                documentation to DISCOM net-meter commissioning.
              </p>
            </div>

            <ol className="space-y-4">
              {SUBSIDY_CONFIG.applicationSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-brand-yellow text-brand-dark font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-sm text-white/90 leading-relaxed">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <div className="pt-4 border-t border-white/15 space-y-3">
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                leftIcon={<ClipboardCheck className="w-5 h-5" aria-hidden="true" />}
                onClick={() => setEligibilityOpen(true)}
              >
                Check Your Eligibility
              </Button>
              <p className="text-[11px] text-white/65 text-center">
                Interactive pre-check tool using configurable policy guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>

      <EligibilityModal
        isOpen={eligibilityOpen}
        onClose={() => setEligibilityOpen(false)}
        onBookConsultation={onBookConsultation}
      />
    </section>
  );
}
