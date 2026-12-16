import React from 'react';
import main3Bg from '../assets/images/main3-bg.jpg';
import arrowIcon from '../assets/images/icon/arrow.svg';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './BrandStorySection.css';

interface BrandStorySectionProps {
  onBrandIntroNavigate: () => void;
}

export const BrandStorySection: React.FC<BrandStorySectionProps> = ({
  onBrandIntroNavigate,
}) => {
  const { ref, revealedLineCount } = useScrollReveal<HTMLElement>(3);

  return (
    <section
      id="section-brand-story"
      ref={ref}
      className="main3-section"
      style={{ backgroundImage: `url(${main3Bg})` }}
      aria-label="브랜드 스토리 섹션"
    >
      <div className="main3-scrim" aria-hidden="true" />

      <div className="container-grid main3-inner">
        <div className="col-span-6 main3-content">
          <h2 className="main3-title">
            <span
              className={`main3-reveal-line ${revealedLineCount >= 1 ? 'is-visible' : ''}`}
            >
              우리는 산업 폐기물을 해체하여
            </span>
            <span
              className={`main3-reveal-line ${revealedLineCount >= 2 ? 'is-visible' : ''}`}
            >
              새로운 형태의 지속 가능한 오브제로
            </span>
            <span
              className={`main3-reveal-line ${revealedLineCount >= 3 ? 'is-visible' : ''}`}
            >
              재탄생시킵니다.
            </span>
          </h2>

          <button
            type="button"
            className="main3-btn"
            onClick={onBrandIntroNavigate}
          >
            <span>Brand Story</span>
            <img src={arrowIcon} alt="" aria-hidden="true" className="main3-btn-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
};
