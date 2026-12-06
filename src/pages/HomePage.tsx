import { CalculatorSection } from '../components/sections/CalculatorSection';
import { FaqSection } from '../components/sections/FaqSection';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { HeroSection } from '../components/sections/HeroSection';
import { InstallationProcessSection } from '../components/sections/InstallationProcessSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SolutionsSection } from '../components/sections/SolutionsSection';
import { SubsidySection } from '../components/sections/SubsidySection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { TrustStatsSection } from '../components/sections/TrustStatsSection';
import { WhyChooseSection } from '../components/sections/WhyChooseSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface HomePageProps {
  onOpenQuote: (source?: string) => void;
}

export function HomePage({ onOpenQuote }: HomePageProps) {
  useDocumentTitle(
    'Solar Source | Power Your Future With Clean Solar Energy',
    'Reduce your electricity bills, embrace renewable energy, and take control of your power with Solar Source rooftop solar solutions.'
  );

  return (
    <>
      <HeroSection onOpenQuote={() => onOpenQuote('hero-cta')} />
      <WhyChooseSection />
      <SolutionsSection />
      <CalculatorSection
        onBookConsultation={() => onOpenQuote('calculator-cta')}
      />
      <InstallationProcessSection />
      <ProjectsSection showViewAllLink />
      <TrustStatsSection />
      <TestimonialsSection />
      <SubsidySection onBookConsultation={() => onOpenQuote('subsidy-cta')} />
      <FaqSection />
      <FinalCtaSection onOpenQuote={() => onOpenQuote('final-cta')} />
    </>
  );
}
