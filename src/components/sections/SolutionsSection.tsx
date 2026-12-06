import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SOLAR_SOLUTIONS } from '../../data/solutions';
import { getSolutions } from '../../services/solarService';
import type { Service } from '../../types';
import { SectionHeader } from '../common/SectionHeader';
import { Badge } from '../ui/Badge';

export function SolutionsSection() {
  const [solutions, setSolutions] = useState<Service[]>(SOLAR_SOLUTIONS);

  useEffect(() => {
    let active = true;
    getSolutions().then((res) => {
      if (active && res.success) {
        setSolutions(res.data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const featuredSolutions = solutions.slice(0, 2);
  const specializedSolutions = solutions.slice(2);

  return (
    <section id="our-solutions" className="py-20 lg:py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Solutions"
          title="Tailored Solar Systems for Every Rooftop"
          description="From independent homes and housing societies to commercial complexes and industrial sheds, Solar Source designs systems matched to your load profile."
        />

        {/* Top Row: Two Featured Flagship Cards (Asymmetric Split) */}
        <div className="grid lg:grid-cols-2 gap-7 mb-7">
          {featuredSolutions.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-3xl overflow-hidden border border-brand-border shadow-card hover:shadow-elevated transition-all duration-300 grid sm:grid-cols-12"
            >
              <div className="sm:col-span-5 relative h-56 sm:h-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {service.badge && (
                  <div className="absolute top-4 left-4">
                    <Badge variant="yellow">{service.badge}</Badge>
                  </div>
                )}
              </div>

              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-brand-dark group-hover:text-brand-green transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-brand-muted leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-brand-text"
                      >
                        <Check
                          className="w-4 h-4 text-brand-green shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    to={service.route}
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-green-dark group/link"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Row: Four Specialized Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specializedSolutions.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl overflow-hidden border border-brand-border shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-brand-dark group-hover:text-brand-green transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-brand-border/60">
                <Link
                  to={service.route}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green hover:text-brand-green-dark group/link"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
