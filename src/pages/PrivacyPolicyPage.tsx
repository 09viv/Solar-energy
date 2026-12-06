import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { CONTACT_PLACEHOLDERS } from '../constants/navigation';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function PrivacyPolicyPage() {
  useDocumentTitle('Privacy Policy | Solar Source');

  return (
    <section className="pt-28 pb-20 lg:pt-36 bg-brand-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-3">
          <Badge variant="green">Legal Information</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Privacy Policy
          </h1>
          <p className="text-sm text-brand-muted">
            Phase 1 Frontend Template — Review and finalize with legal counsel
            prior to production launch.
          </p>
        </div>

        <Card className="p-6 sm:p-10 space-y-6 text-sm sm:text-base text-brand-text leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-brand-dark">
              1. Phase 1 Frontend Data Notice
            </h2>
            <p className="text-brand-muted">
              This website is currently running as a Phase 1 frontend-only
              demonstration. Form inputs entered in consultation, calculator, or
              contact forms remain solely within your browser session and are not
              transmitted to external servers or third-party databases.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-brand-dark">
              2. Intended Information Collection (Upon Live Deployment)
            </h2>
            <p className="text-brand-muted">
              Once backend services are connected, Solar Source may collect
              contact details (name, phone number, email address, city) and
              electricity consumption information strictly for preparing rooftop
              solar assessments, technical proposals, and subsidy guidance.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-brand-dark">
              3. Cookies &amp; Analytics
            </h2>
            <p className="text-brand-muted">
              Essential browser state may be used to remember interface
              interactions. Any future analytics or cookie consent mechanisms
              will be disclosed prior to activation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-brand-dark">
              4. Contact for Privacy Queries
            </h2>
            <p className="text-brand-muted">
              For privacy-related questions, reach out via Email:{' '}
              {CONTACT_PLACEHOLDERS.email} or Address:{' '}
              {CONTACT_PLACEHOLDERS.address}.
            </p>
          </section>
        </Card>
      </div>
    </section>
  );
}
