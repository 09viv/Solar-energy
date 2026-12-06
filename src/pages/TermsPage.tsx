import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function TermsPage() {
  useDocumentTitle('Terms and Conditions | Solar Source');

  return (
    <section className="pt-28 pb-20 lg:pt-36 bg-brand-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-3">
          <Badge variant="green">Legal Information</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Terms and Conditions
          </h1>
          <p className="text-sm text-brand-muted">
            Phase 1 Frontend Template — Update with official company terms prior
            to commercial operation.
          </p>
        </div>

        <Card className="p-6 sm:p-10 space-y-6 text-sm sm:text-base text-brand-text leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-brand-dark">
              1. Illustrative Estimates &amp; Calculator Disclaimers
            </h2>
            <p className="text-brand-muted">
              All outputs from the Solar Savings Calculator—including recommended
              system capacity (kW), estimated generation, cost, savings, and
              payback period—are indicative estimates only. Final specifications
              and pricing depend on physical site inspection, roof geometry,
              shading, sanctioned electrical load, and local DISCOM rules.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-brand-dark">
              2. Sample Content &amp; Demo Data
            </h2>
            <p className="text-brand-muted">
              Project entries, testimonials, and summary metrics marked as
              sample or demo content are illustrative placeholders for frontend
              preview purposes and do not constitute historical performance
              guarantees.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-brand-dark">
              3. Government Subsidy Information
            </h2>
            <p className="text-brand-muted">
              Information regarding government rooftop solar schemes (such as PM
              Surya Ghar) is provided for general awareness and is subject to
              change by central/state authorities and local electricity
              distribution companies. Users must verify current rules on
              official government portals.
            </p>
          </section>
        </Card>
      </div>
    </section>
  );
}
