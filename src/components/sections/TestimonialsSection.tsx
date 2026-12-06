import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { MOCK_TESTIMONIALS } from '../../data/testimonials';
import { getTestimonials } from '../../services/solarService';
import type { Testimonial } from '../../types';
import { DemoBadge } from '../common/DemoBadge';
import { SectionHeader } from '../common/SectionHeader';

export function TestimonialsSection() {
  const [testimonials, setTestimonials] =
    useState<Testimonial[]>(MOCK_TESTIMONIALS);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let active = true;
    getTestimonials().then((res) => {
      if (active && res.success) {
        setTestimonials(res.data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const total = testimonials.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const activeTestimonial = testimonials[currentIndex] ?? testimonials[0];

  return (
    <section id="testimonials" className="py-20 lg:py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Customer Stories"
          title="What Solar Adopters Say"
          description="Preview how homeowner and commercial experiences are presented across the Solar Source platform."
          extra={<DemoBadge label="DEMO CONTENT — Sample Reviews" />}
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-3xl border border-brand-border shadow-elevated p-6 sm:p-10 md:p-12">
            {/* Quote Accent */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-green-light text-brand-green flex items-center justify-center">
                <Quote className="w-6 h-6" aria-hidden="true" />
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="flex items-center gap-1"
                  aria-label={`Rated ${activeTestimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < activeTestimonial.rating
                          ? 'text-brand-yellow fill-brand-yellow'
                          : 'text-brand-border'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                  Demo Content
                </span>
              </div>
            </div>

            {/* Active Slide */}
            <div className="min-h-[150px] flex flex-col justify-between transition-opacity duration-300">
              <blockquote className="text-lg sm:text-xl md:text-2xl font-medium text-brand-dark leading-relaxed">
                “{activeTestimonial.feedback}”
              </blockquote>

              <div className="mt-8 pt-6 border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-brand-green text-white font-bold flex items-center justify-center text-sm shrink-0">
                    {activeTestimonial.avatarInitials}
                  </div>
                  <div>
                    <p className="font-bold text-brand-dark">
                      {activeTestimonial.customerName}
                    </p>
                    <p className="text-xs sm:text-sm text-brand-muted">
                      {activeTestimonial.location} • {activeTestimonial.systemSize}
                    </p>
                  </div>
                </div>

                {/* Prev / Next Controls */}
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="w-10 h-10 rounded-xl border border-brand-border bg-brand-bg text-brand-dark hover:bg-brand-green hover:text-white hover:border-brand-green transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="w-10 h-10 rounded-xl border border-brand-border bg-brand-bg text-brand-dark hover:bg-brand-green hover:text-white hover:border-brand-green transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Indicators */}
          <div
            className="flex items-center justify-center gap-2 mt-6"
            role="tablist"
            aria-label="Testimonial pagination"
          >
            {testimonials.map((item, index) => {
              const isSelected = index === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View testimonial ${index + 1}`}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green ${
                    isSelected
                      ? 'w-8 bg-brand-green'
                      : 'w-2.5 bg-brand-border hover:bg-brand-green/50'
                  }`}
                />
              );
            })}
          </div>

          <p className="mt-4 text-center text-xs text-brand-muted">
            Disclaimer: Testimonials above are sample demo entries for UI
            preview purposes and do not represent verified customer reviews.
          </p>
        </div>
      </div>
    </section>
  );
}
