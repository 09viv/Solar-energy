import type { Consultation, ContactEnquiry } from '../types';

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

/**
 * Normalizes and validates an Indian 10-digit mobile number.
 * Accepts optional +91 or leading 0 formatting.
 */
export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateConsultationForm(
  values: Omit<Consultation, 'monthlyBill'> & { monthlyBill: string | number }
): ValidationErrors<Consultation> {
  const errors: ValidationErrors<Consultation> = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!values.mobileNumber.trim()) {
    errors.mobileNumber = 'Please enter your mobile number.';
  } else if (!isValidIndianMobile(values.mobileNumber)) {
    errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }

  if (!values.city.trim()) {
    errors.city = 'Please enter your city.';
  } else if (values.city.trim().length < 2) {
    errors.city = 'Please enter a valid city name.';
  }

  const billNumeric = Number(values.monthlyBill);
  if (values.monthlyBill === '' || Number.isNaN(billNumeric)) {
    errors.monthlyBill = 'Please enter your average monthly electricity bill.';
  } else if (billNumeric < 500) {
    errors.monthlyBill = 'Monthly bill should be at least ₹500.';
  } else if (billNumeric > 10000000) {
    errors.monthlyBill = 'Please enter a valid monthly bill amount.';
  }

  if (!values.propertyType) {
    errors.propertyType = 'Please select a property type.';
  }

  return errors;
}

export function validateContactForm(
  values: ContactEnquiry
): ValidationErrors<ContactEnquiry> {
  const errors: ValidationErrors<ContactEnquiry> = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.mobileNumber.trim()) {
    errors.mobileNumber = 'Please enter your mobile number.';
  } else if (!isValidIndianMobile(values.mobileNumber)) {
    errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please enter your city.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please share a brief note about your solar requirement.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}
