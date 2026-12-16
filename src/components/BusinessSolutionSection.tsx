import React from 'react';
import main4Bg from '../assets/images/main4-bg.jpg';
import arrowIcon from '../assets/images/icon/arrow.svg';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './BusinessSolutionSection.css';

interface BusinessSolutionSectionProps {
  onBusinessNavigate: () => void;
}

export const BusinessSolutionSection: React.FC<BusinessSolutionSectionProps> = ({
  onBusinessNavigate,
}) => {
  const { ref, revealedLineCount } = useScrollReveal<HTMLElement>(4);

  return (
    <section
      id="section-business-solution"
      ref={ref}
      className="main4-section"
      style={{ backgroundImage: `url(${main4Bg})` }}
      aria-label="사업 영역 및 솔루션 섹션"
    >
      <div className="main4-scrim" aria-hidden="true" />

      <div className="container-grid main4-inner">
        <div className="main4-content">
          <h2 className="main4-title">
            <span
              className={`main4-reveal-line ${revealedLineCount >= 1 ? 'is-visible' : ''}`}
            >
              기업 폐기물 수거 컨설팅부터
            </span>
            <span
              className={`main4-reveal-line ${revealedLineCount >= 2 ? 'is-visible' : ''}`}
            >
              원사 분해, 정밀 패턴 설계, 고강도 봉제까지
            </span>
            <span
              className={`main4-reveal-line ${revealedLineCount >= 3 ? 'is-visible' : ''}`}
            >
              자원 순환의 모든 단계를
            </span>
            <span
              className={`main4-reveal-line ${revealedLineCount >= 4 ? 'is-visible' : ''}`}
            >
              엔드투엔드로 설계합니다.
            </span>
          </h2>

          <button
            type="button"
            className="main4-btn"
            onClick={onBusinessNavigate}
          >
            <span>사업 영역 및 솔루션</span>
            <img src={arrowIcon} alt="" aria-hidden="true" className="main4-btn-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
};
