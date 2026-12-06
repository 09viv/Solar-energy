import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_PROJECTS } from '../../data/projects';
import { getProjects } from '../../services/solarService';
import type { Project, ProjectCategory } from '../../types';
import { DemoBadge } from '../common/DemoBadge';
import { SectionHeader } from '../common/SectionHeader';
import { Badge } from '../ui/Badge';

type FilterCategory = 'All Projects' | ProjectCategory;

const CATEGORIES: FilterCategory[] = [
  'All Projects',
  'Residential',
  'Commercial',
  'Industrial',
];

interface ProjectsSectionProps {
  showViewAllLink?: boolean;
}

export function ProjectsSection({
  showViewAllLink = true,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<FilterCategory>('All Projects');
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);

  useEffect(() => {
    let active = true;
    getProjects(activeCategory).then((res) => {
      if (active && res.success) {
        setProjects(res.data);
      }
    });
    return () => {
      active = false;
    };
  }, [activeCategory]);

  return (
    <section
      id="our-projects"
      className="py-20 lg:py-24 bg-white border-t border-brand-border/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Project Showcase"
          title="Our Projects"
          description="Explore illustrative sample installations across residential rooftops, commercial buildings, and industrial facilities."
          extra={<DemoBadge label="Sample / Demo Portfolio" />}
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green ${
                  isSelected
                    ? 'bg-brand-green text-white shadow-sm'
                    : 'bg-brand-bg text-brand-text border border-brand-border hover:border-brand-green/50 hover:text-brand-green'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group bg-brand-bg/50 rounded-2xl overflow-hidden border border-brand-border shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.category} sample solar project`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <Badge variant="dark">{project.category}</Badge>
                  <Badge variant="demo">Demo</Badge>
                </div>
                <div className="absolute bottom-3.5 right-3.5 px-3 py-1 rounded-full bg-brand-yellow text-brand-dark text-xs font-extrabold shadow-sm flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{project.capacityKw} kW</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-brand-muted mb-2">
                    <MapPin className="w-3.5 h-3.5 text-brand-green shrink-0" aria-hidden="true" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-dark group-hover:text-brand-green transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-brand-border/70 flex items-center justify-between text-xs">
                  <span className="font-semibold text-brand-text">
                    {project.systemType}
                  </span>
                  <span className="text-brand-muted">Illustrative Example</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-brand-muted">
          Note: All project entries above are sample/demo configurations for
          Phase 1 website presentation and do not represent actual completed
          installations.
        </p>

        {showViewAllLink && (
          <div className="mt-8 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-brand-green text-brand-green font-semibold text-sm hover:bg-brand-green hover:text-white transition-colors"
            >
              <span>Explore Full Sample Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
