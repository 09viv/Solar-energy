import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { submitContactEnquiry } from '../../services/solarService';
import type { ContactEnquiry, PropertyType } from '../../types';
import {
  validateContactForm,
  type ValidationErrors,
} from '../../utils/validation';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

export function ContactForm() {
  const [formState, setFormState] = useState<ContactEnquiry>({
    fullName: '',
    email: '',
    mobileNumber: '',
    city: '',
    propertyType: 'Residential',
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<ContactEnquiry>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const handleChange = <K extends keyof ContactEnquiry>(
    field: K,
    value: ContactEnquiry[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitContactEnquiry(formState);
      if (response.success) {
        setSubmitted(response.data);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormState({
      fullName: '',
      email: '',
      mobileNumber: '',
      city: '',
      propertyType: 'Residential',
      message: '',
    });
    setErrors({});
    setSubmitted(null);
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl bg-brand-green-light/70 border border-brand-green/25 p-8 text-center space-y-4 animate-fade-in"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto w-14 h-14 rounded-full bg-brand-green text-white flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
            Frontend Simulation • Ref: {submitted.referenceId}
          </p>
          <h3 className="text-xl font-bold text-brand-dark">
            Enquiry Simulated Successfully
          </h3>
          <p className="text-sm text-brand-text max-w-md mx-auto leading-relaxed">
            {submitted.message}
          </p>
        </div>
        <Button variant="outline" onClick={handleReset}>
          Send Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          name="contactFullName"
          placeholder="Your full name"
          value={formState.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
          error={errors.fullName}
          required
        />
        <Input
          label="Email Address"
          name="contactEmail"
          type="email"
          placeholder="you@example.com"
          value={formState.email}
          onChange={(e) => handleChange('email', e.target.value)}
          error={errors.email}
          required
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Mobile Number"
          name="contactMobile"
          type="tel"
          inputMode="numeric"
          prefixNode="+91"
          placeholder="10-digit mobile number"
          value={formState.mobileNumber}
          onChange={(e) => handleChange('mobileNumber', e.target.value)}
          error={errors.mobileNumber}
          required
        />
        <Input
          label="City"
          name="contactCity"
          placeholder="e.g., Pune"
          value={formState.city}
          onChange={(e) => handleChange('city', e.target.value)}
          error={errors.city}
          required
        />
      </div>

      <Select
        label="Property Type"
        name="contactPropertyType"
        value={formState.propertyType}
        onChange={(e) =>
          handleChange('propertyType', e.target.value as PropertyType)
        }
        options={[
          { value: 'Residential', label: 'Residential' },
          { value: 'Commercial', label: 'Commercial' },
        ]}
        required
      />

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-brand-text"
        >
          Project Details / Message
          <span className="text-red-600 ml-0.5" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Tell us about your roof type, average electricity bill, or any questions..."
          value={formState.message}
          onChange={(e) => handleChange('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/70 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-green/25 focus:border-brand-green ${
            errors.message
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
              : 'border-brand-border hover:border-brand-green/50'
          }`}
          required
        />
        {errors.message && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isSubmitting}
        rightIcon={<Send className="w-4 h-4" aria-hidden="true" />}
      >
        {isSubmitting ? 'Sending Preview...' : 'Send Enquiry'}
      </Button>
    </form>
  );
}
