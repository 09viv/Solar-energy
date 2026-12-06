import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, FileCheck2 } from 'lucide-react';
import { SUBSIDY_CONFIG } from '../../constants/subsidyConfig';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface EligibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation: () => void;
}

export function EligibilityModal({
  isOpen,
  onClose,
  onBookConsultation,
}: EligibilityModalProps) {
  const [propertyIsResidential, setPropertyIsResidential] = useState<'yes' | 'no'>('yes');
  const [hasOwnRoof, setHasOwnRoof] = useState<'yes' | 'no'>('yes');
  const [priorSubsidy, setPriorSubsidy] = useState<'no' | 'yes'>('no');
  const [plannedCapacity, setPlannedCapacity] = useState<'1-2' | '3' | 'above-3'>('3');

  const isLikelyEligible =
    propertyIsResidential === 'yes' &&
    hasOwnRoof === 'yes' &&
    priorSubsidy === 'no';

  const matchedTier =
    plannedCapacity === '1-2'
      ? SUBSIDY_CONFIG.tiers[0]
      : plannedCapacity === '3'
      ? SUBSIDY_CONFIG.tiers[1]
      : SUBSIDY_CONFIG.tiers[2];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Residential Solar Subsidy Eligibility Check"
      subtitle={`Interactive guide based on configurable ${SUBSIDY_CONFIG.schemeName} reference parameters.`}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="demo">Configurable Policy Information</Badge>
          <Badge variant="green">Frontend Pre-Check Tool</Badge>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border space-y-2.5">
            <p className="text-sm font-semibold text-brand-dark">
              1. Is this for a residential electricity connection?
            </p>
            <div className="flex gap-2">
              {(['yes', 'no'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPropertyIsResidential(opt)}
                  className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold border transition-colors ${
                    propertyIsResidential === opt
                      ? 'bg-brand-green text-white border-brand-green'
                      : 'bg-white text-brand-text border-brand-border hover:border-brand-green/50'
                  }`}
                >
                  {opt === 'yes' ? 'Yes, Residential' : 'No, Commercial'}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border space-y-2.5">
            <p className="text-sm font-semibold text-brand-dark">
              2. Do you have ownership & shadow-free roof access?
            </p>
            <div className="flex gap-2">
              {(['yes', 'no'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setHasOwnRoof(opt)}
                  className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold border transition-colors ${
                    hasOwnRoof === opt
                      ? 'bg-brand-green text-white border-brand-green'
                      : 'bg-white text-brand-text border-brand-border hover:border-brand-green/50'
                  }`}
                >
                  {opt === 'yes' ? 'Yes' : 'No / Shared'}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border space-y-2.5">
            <p className="text-sm font-semibold text-brand-dark">
              3. Have you availed a central solar subsidy before?
            </p>
            <div className="flex gap-2">
              {(['no', 'yes'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPriorSubsidy(opt)}
                  className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold border transition-colors ${
                    priorSubsidy === opt
                      ? 'bg-brand-green text-white border-brand-green'
                      : 'bg-white text-brand-text border-brand-border hover:border-brand-green/50'
                  }`}
                >
                  {opt === 'no' ? 'No (First Time)' : 'Yes'}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border space-y-2.5">
            <p className="text-sm font-semibold text-brand-dark">
              4. Indicative system size you are exploring?
            </p>
            <div className="flex gap-2">
              {(
                [
                  { id: '1-2', label: '1–2 kW' },
                  { id: '3', label: '3 kW' },
                  { id: 'above-3', label: 'Above 3 kW' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPlannedCapacity(item.id)}
                  className={`flex-1 py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                    plannedCapacity === item.id
                      ? 'bg-brand-green text-white border-brand-green'
                      : 'bg-white text-brand-text border-brand-border hover:border-brand-green/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Box */}
        <div
          className={`rounded-2xl p-5 border ${
            isLikelyEligible
              ? 'bg-brand-green-light/70 border-brand-green/30'
              : 'bg-amber-50 border-amber-200'
          }`}
        >
          <div className="flex items-start gap-3">
            {isLikelyEligible ? (
              <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="space-y-1.5">
              <h4 className="font-bold text-brand-dark">
                {isLikelyEligible
                  ? 'You appear aligned with standard residential subsidy criteria'
                  : 'Standard residential subsidy may not apply directly'}
              </h4>
              <p className="text-sm text-brand-text leading-relaxed">
                {isLikelyEligible
                  ? `Reference tier for ${matchedTier.capacityRange}: ${matchedTier.maxIllustrativeAmount}. Actual approval depends on DISCOM technical feasibility and DCR-compliant equipment.`
                  : 'Central residential subsidies typically apply to first-time residential connections with individual rooftop access. Commercial entities or housing societies may follow separate policy norms or accelerated depreciation benefits.'}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-brand-bg border border-brand-border p-4 text-xs text-brand-muted leading-relaxed flex items-start gap-2.5">
          <FileCheck2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
          <p>{SUBSIDY_CONFIG.disclaimer}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-brand-border">
          <a
            href={SUBSIDY_CONFIG.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:underline"
          >
            <span>Verify on {SUBSIDY_CONFIG.officialPortalLabel}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
          <Button
            variant="secondary"
            onClick={() => {
              onClose();
              onBookConsultation();
            }}
          >
            Request Subsidy Assistance
          </Button>
        </div>
      </div>
    </Modal>
  );
}
