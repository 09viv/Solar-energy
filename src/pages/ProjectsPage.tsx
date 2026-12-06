import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { DemoBadge } from '../components/common/DemoBadge';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface ProjectsPageProps {
  onOpenQuote: (source?: string) => void;
}

export function ProjectsPage({ onOpenQuote }: ProjectsPageProps) {
  useDocumentTitle(
    'Our Projects (Sample Gallery) | Solar Source',
    'Browse sample residential, commercial, and industrial solar project configurations.'
  );

  return (
    <>
      <section className="pt-28 pb-10 lg:pt-36 bg-brand-bg border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <DemoBadge label="Sample / Demo Project Gallery" />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight">
            Solar Installations Across Segments
          </h1>
          <p className="text-base sm:text-lg text-brand-muted max-w-2xl mx-auto">
            Filter our illustrative Phase 1 project showcase across residential
            homes, commercial campuses, and industrial facilities.
          </p>
        </div>
      </section>

      <ProjectsSection showViewAllLink={false} />
      <FinalCtaSection onOpenQuote={() => onOpenQuote('projects-final-cta')} />
    </>
  );
}
