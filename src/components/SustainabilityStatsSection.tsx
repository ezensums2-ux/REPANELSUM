import React, { useEffect, useRef, useState } from 'react';
import './SustainabilityStatsSection.css';

interface StatItem {
  target: number;
  unit: string;
  color: string;
  label: string;
  desc: string;
}

const STATS: StatItem[] = [
  {
    target: 125000,
    unit: 'kg',
    color: '#D59902',
    label: '소재 누적 수거량',
    desc: '버려진 산업 소재의 새로운 시작',
  },
  {
    target: 98500,
    unit: 'kg',
    color: '#002BC8',
    label: '폐기물 절감량',
    desc: '폐기되는 자원을 줄이는 노력',
  },
  {
    target: 85000,
    unit: '개',
    color: '#F85301',
    label: '업사이클링 가방 제작 수',
    desc: '새로운 가치를 담아낸 제품',
  },
  {
    target: 215000,
    unit: 'kg',
    color: '#02510D',
    label: '탄소배출 절감량',
    desc: '지구의 내일을 위한 작은 실천',
  },
];

function getInitialCounts(): number[] {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return STATS.map((s) => s.target);
  }
  return STATS.map(() => 0);
}

export const SustainabilityStatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);
  const [counts, setCounts] = useState<number[]>(getInitialCounts);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const el = sectionRef.current;
    if (!el) return;

    let rafId = 0;

    const startCountUp = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const duration = 1600;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(STATS.map((item) => Math.round(item.target * eased)));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setCounts(STATS.map((item) => item.target));
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCountUp();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="section-sustainability-stats"
      ref={sectionRef}
      className="stats-section"
      aria-label="숫자로 만나는 지속가능성"
    >
      <div className="container-grid">
        <div className="col-span-12 stats-header">
          <h2 className="stats-title">숫자로 만나는 지속가능성</h2>
        </div>
      </div>

      <div className="container-grid stats-grid">
        {STATS.map((item, idx) => (
          <div key={item.label} className="col-span-3 stats-item">
            <div className="stats-number-row">
              <span className="stats-number" style={{ color: item.color }}>
                {counts[idx].toLocaleString('en-US')}
              </span>
              <span className="stats-unit">{item.unit}</span>
            </div>
            <p className="stats-label">{item.label}</p>
            <p className="stats-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
