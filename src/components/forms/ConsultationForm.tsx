import { useState, type FormEvent } from 'react';
import { CheckCircle2, Shield, Sparkles } from 'lucide-react';
import { submitConsultationEnquiry } from '../../services/solarService';
import type { PropertyType } from '../../types';
import {
  validateConsultationForm,
  type ValidationErrors,
} from '../../utils/validation';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface ConsultationFormProps {
  source?: string;
  defaultPropertyType?: PropertyType;
  submitLabel?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface FormState {
  fullName: string;
  mobileNumber: string;
  city: string;
  monthlyBill: string;
  propertyType: PropertyType;
}

export function ConsultationForm({
  source = 'hero-consultation',
  defaultPropertyType = 'Residential',
  submitLabel = 'Get Free Consultation',
  compact = false,
  onSuccess,
}: ConsultationFormProps) {
  const [formState, setFormState] = useState<FormState>({
    fullName: '',
    mobileNumber: '',
    city: '',
    monthlyBill: '5000',
    propertyType: defaultPropertyType,
  });

  const [errors, setErrors] = useState<ValidationErrors<{
    fullName: string;
    mobileNumber: string;
    city: string;
    monthlyBill: number;
    propertyType: PropertyType;
  }>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const handleFieldChange = <K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validateConsultationForm(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitConsultationEnquiry({
        fullName: formState.fullName,
        mobileNumber: formState.mobileNumber,
        city: formState.city,
        monthlyBill: Number(formState.monthlyBill),
        propertyType: formState.propertyType,
        source,
      });

      if (response.success) {
        setSubmitResult({
          referenceId: response.data.referenceId,
          message: response.data.message,
        });
        onSuccess?.();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormState({
      fullName: '',
      mobileNumber: '',
      city: '',
      monthlyBill: '5000',
      propertyType: defaultPropertyType,
    });
    setErrors({});
    setSubmitResult(null);
  };

  if (submitResult) {
    return (
      <div
        className="rounded-2xl bg-brand-green-light/70 border border-brand-green/25 p-6 text-center space-y-4 animate-fade-in"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto w-14 h-14 rounded-full bg-brand-green text-white flex items-center justify-center shadow-sm">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
            Simulation Successful • Ref: {submitResult.referenceId}
          </p>
          <h4 className="text-lg font-bold text-brand-dark">
            Consultation Request Previewed
          </h4>
          <p className="text-sm text-brand-text leading-relaxed">
            {submitResult.message}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={handleReset}>
          Submit Another Preview
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={compact ? 'grid sm:grid-cols-2 gap-3.5' : 'space-y-3.5'}>
        <Input
          label="Full Name"
          name="fullName"
          placeholder="e.g., Rohan Sharma"
          value={formState.fullName}
          onChange={(e) => handleFieldChange('fullName', e.target.value)}
          error={errors.fullName}
          required
          autoComplete="name"
        />

        <Input
          label="Mobile Number"
          name="mobileNumber"
          type="tel"
          inputMode="numeric"
          placeholder="10-digit mobile number"
          prefixNode="+91"
          value={formState.mobileNumber}
          onChange={(e) => handleFieldChange('mobileNumber', e.target.value)}
          error={errors.mobileNumber}
          required
          autoComplete="tel"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-3.5">
        <Input
          label="City"
          name="city"
          placeholder="e.g., Pune"
          value={formState.city}
          onChange={(e) => handleFieldChange('city', e.target.value)}
          error={errors.city}
          required
          autoComplete="address-level2"
        />

        <Input
          label="Monthly Electricity Bill"
          name="monthlyBill"
          type="number"
          min={500}
          step={100}
          prefixNode="₹"
          placeholder="e.g., 5000"
          value={formState.monthlyBill}
          onChange={(e) => handleFieldChange('monthlyBill', e.target.value)}
          error={errors.monthlyBill}
          required
        />
      </div>

      <Select
        label="Property Type"
        name="propertyType"
        value={formState.propertyType}
        onChange={(e) =>
          handleFieldChange('propertyType', e.target.value as PropertyType)
        }
        options={[
          { value: 'Residential', label: 'Residential (Home / Villa / Society)' },
          { value: 'Commercial', label: 'Commercial (Office / Factory / Shop)' },
        ]}
        error={errors.propertyType}
        required
      />

      <Button
        type="submit"
        variant="secondary"
        size="lg"
        fullWidth
        isLoading={isSubmitting}
        rightIcon={<Sparkles className="w-4 h-4" aria-hidden="true" />}
        className="mt-1"
      >
        {isSubmitting ? 'Simulating Request...' : submitLabel}
      </Button>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-brand-muted text-center pt-1">
        <Shield className="w-3.5 h-3.5 text-brand-green shrink-0" aria-hidden="true" />
        <span>Frontend Phase 1 preview — no external data submission occurs.</span>
      </p>
    </form>
  );
}
