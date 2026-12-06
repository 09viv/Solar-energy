import { useEffect, useRef, useState } from 'react';
import { Award, Home, Smile, Zap } from 'lucide-react';
import { MOCK_TRUST_STATS } from '../../data/stats';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import { getTrustStats } from '../../services/solarService';
import type { TrustStat } from '../../types';
import { formatIndianNumber } from '../../utils/formatters';
import { DemoBadge } from '../common/DemoBadge';

const statIcons = [Home, Zap, Smile, Award] as const;

function StatCounterCard({
  stat,
  index,
  isVisible,
}: {
  stat: TrustStat;
  index: number;
  isVisible: boolean;
}) {
  const animatedValue = useAnimatedCounter(stat.value, isVisible, 1400);
  const Icon = statIcons[index % statIcons.length];

  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-7 text-center backdrop-blur-sm hover:bg-white/10 transition-colors">
      <div className="mx-auto w-12 h-12 rounded-2xl bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow flex items-center justify-center mb-4">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>
      <p className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
        {stat.prefix}
        {formatIndianNumber(animatedValue)}
        <span className="text-brand-yellow">{stat.suffix}</span>
      </p>
      <h3 className="mt-2 text-base font-bold text-white">{stat.label}</h3>
      <p className="mt-1 text-xs text-white/65 leading-relaxed">
        {stat.description}
      </p>
    </div>
  );
}

export function TrustStatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [stats, setStats] = useState<TrustStat[]>(MOCK_TRUST_STATS);

  useEffect(() => {
    let active = true;
    getTrustStats().then((res) => {
      if (active && res.success) {
        setStats(res.data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-trust-us"
      className="py-20 lg:py-24 bg-brand-dark text-white relative overflow-hidden"
    >
      {/* Subtle architectural grid lines */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #FFC928 0%, transparent 45%), radial-gradient(circle at 80% 80%, #146B45 0%, transparent 50%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-yellow/20 text-brand-yellow border border-brand-yellow/35">
                Track Record Snapshot
              </span>
              <DemoBadge label="Illustrative Demo Statistics" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Why Customers Trust Solar Source
            </h2>
            <p className="text-white/75 text-base sm:text-lg leading-relaxed">
              Built around engineering transparency, reliable hardware, and
              attentive post-installation support.
            </p>
          </div>
          <p className="text-xs text-white/60 max-w-xs md:text-right">
            Figures shown are illustrative demo benchmarks stored in centralized
            mock data for Phase 1 preview.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCounterCard
              key={stat.id}
              stat={stat}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
