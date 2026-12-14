import React, { useEffect, useRef, useState } from 'react';
import main2Bg from '../assets/images/main2-bg.jpg';
import './BrandValueSection.css';

interface ScrollState {
  scale: number;
  overlayOpacity: number;
  line1: number;
  line2: number;
  line3: number;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function segmentProgress(progress: number, start: number, end: number): number {
  return easeOutCubic(clamp((progress - start) / (end - start), 0, 1));
}

function getInitialScrollState(): ScrollState {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return { scale: 1, overlayOpacity: 0.34, line1: 1, line2: 1, line3: 1 };
  }
  return { scale: 0.56, overlayOpacity: 0, line1: 0, line2: 0, line3: 0 };
}

export const BrandValueSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  const [state, setState] = useState<ScrollState>(getInitialScrollState);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const section = sectionRef.current;
      const sticky = stickyRef.current;
      if (!section || !sticky) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 850;

      // 1) KV에서 내려와 섹션 상단이 뷰포트 상단(0)에 도달할 때까지 이미지가 작았다가 전체 크기로 커짐
      const entryRange = Math.max(vh * 0.85, 1);
      const entryRaw = clamp((entryRange - rect.top) / entryRange, 0, 1);
      const scale = 0.56 + 0.44 * easeOutCubic(entryRaw);

      // 2) 섹션 도달 후 스크롤 진행에 따라 텍스트가 한 줄씩 올라옴
      const scrollDistance = Math.max(section.offsetHeight - sticky.offsetHeight, 1);
      const stickyRaw = clamp(-rect.top / scrollDistance, 0, 1);

      const line1 = segmentProgress(stickyRaw, 0.05, 0.3);
      const line2 = segmentProgress(stickyRaw, 0.3, 0.55);
      const line3 = segmentProgress(stickyRaw, 0.55, 0.8);
      const overlayOpacity = clamp(line1 * 0.34, 0, 0.34);

      setState({
        scale,
        overlayOpacity,
        line1,
        line2,
        line3,
      });
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      id="section-brand-value"
      ref={sectionRef}
      className="main2-section"
      aria-label="브랜드 가치 섹션"
    >
      <div ref={stickyRef} className="main2-sticky-stage">
        {/* 작았을 때 #FFFFFF 뒷배경 위에서 전체 크기로 확대되는 배경 이미지 */}
        <div
          className="main2-bg-layer"
          style={{
            backgroundImage: `url(${main2Bg})`,
            transform: `scale(${state.scale})`,
          }}
        />

        {/* 텍스트 가독성을 위한 은은한 다크 딤 레이어 */}
        <div
          className="main2-scrim"
          style={{ opacity: state.overlayOpacity }}
          aria-hidden="true"
        />

        {/* 배경 위 가운데 정렬 텍스트 (스크롤마다 한 줄씩 상승) */}
        <div className="container-pad main2-text-wrap">
          <h2 className="main2-heading">
            <span className="main2-line-mask">
              <span
                className="main2-line"
                style={{
                  opacity: state.line1,
                  transform: `translateY(${(1 - state.line1) * 100}%)`,
                }}
              >
                버려진 소재에
              </span>
            </span>
            <span className="main2-line-mask">
              <span
                className="main2-line"
                style={{
                  opacity: state.line2,
                  transform: `translateY(${(1 - state.line2) * 100}%)`,
                }}
              >
                새로운 가치를 더하다.
              </span>
            </span>
          </h2>

          <p className="main2-sub-mask">
            <span
              className="main2-sub"
              style={{
                opacity: state.line3,
                transform: `translateY(${(1 - state.line3) * 100}%)`,
              }}
            >
              REPANELSUM은 소재가 지닌 색과 질감을 가방에 담습니다.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
