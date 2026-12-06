import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../../data/faqs';
import { getFAQs } from '../../services/solarService';
import type { FAQ } from '../../types';
import { SectionHeader } from '../common/SectionHeader';

export function FaqSection() {
  const [faqs, setFaqs] = useState<FAQ[]>(FAQ_DATA);
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  useEffect(() => {
    let active = true;
    getFAQs().then((res) => {
      if (active && res.success) {
        setFaqs(res.data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="py-20 lg:py-24 bg-brand-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          description="Clear answers on rooftop solar pricing, generation capacity, panel longevity, subsidies, and maintenance."
        />

        <div className="space-y-3.5">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl bg-white border transition-colors ${
                  isOpen
                    ? 'border-brand-green/40 shadow-card'
                    : 'border-brand-border hover:border-brand-green/30'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-2xl"
                  >
                    <span className="text-base sm:text-lg font-bold text-brand-dark">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-brand-green text-white rotate-180'
                          : 'bg-brand-bg text-brand-dark'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-brand-muted leading-relaxed border-t border-brand-border/50 pt-3.5">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
