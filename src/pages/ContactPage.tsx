import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../components/forms/ContactForm';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { CONTACT_PLACEHOLDERS } from '../constants/navigation';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(
    'Contact Us | Solar Source',
    'Get in touch with Solar Source for residential or commercial rooftop solar consultations.'
  );

  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <Badge variant="green">Get In Touch</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight">
            Contact Solar Source
          </h1>
          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            Have questions about rooftop solar sizing, system pricing, or
            installation timelines? Send an enquiry below.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Placeholder Card */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-brand-dark">
                  Office &amp; Consultation Desk
                </h2>
                <p className="text-sm text-brand-muted mt-1">
                  Placeholder contact fields ready to be updated with verified
                  business details.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Address
                    </p>
                    <p className="text-sm font-semibold text-brand-dark mt-0.5">
                      {CONTACT_PLACEHOLDERS.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Phone
                    </p>
                    <p className="text-sm font-semibold text-brand-dark mt-0.5">
                      {CONTACT_PLACEHOLDERS.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-brand-dark mt-0.5">
                      {CONTACT_PLACEHOLDERS.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Consultation Hours
                    </p>
                    <p className="text-sm font-semibold text-brand-dark mt-0.5">
                      Monday – Saturday, 9:30 AM – 6:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Phase 1 Frontend Preview: Form submissions on this page run
                locally in your browser to demonstrate validation and user
                feedback. No backend API requests are sent.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <h2 className="text-xl font-bold text-brand-dark mb-1">
                Send Us an Enquiry
              </h2>
              <p className="text-sm text-brand-muted mb-6">
                Fill in the details below to preview the Solar Source contact
                enquiry workflow.
              </p>
              <ContactForm />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
