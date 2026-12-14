import React from 'react';
import main4Bg from '../assets/images/main4-bg.jpg';
import arrowIcon from '../assets/images/icon/arrow.svg';
import './BusinessSolutionSection.css';

export const BusinessSolutionSection: React.FC = () => {
  return (
    <section
      id="section-business-solution"
      className="main4-section"
      style={{ backgroundImage: `url(${main4Bg})` }}
      aria-label="사업 영역 및 솔루션 섹션"
    >
      <div className="main4-scrim" aria-hidden="true" />

      <div className="container-grid main4-inner">
        <div className="main4-content">
          <h2 className="main4-title">
            기업 폐기물 수거 컨설팅부터
            <br />
            원사 분해, 정밀 패턴 설계, 고강도 봉제까지
            <br />
            자원 순환의 모든 단계를
            <br />
            엔드투엔드로 설계합니다.
          </h2>

          <button type="button" className="main4-btn">
            <span>사업 영역 및 솔루션</span>
            <img src={arrowIcon} alt="" aria-hidden="true" className="main4-btn-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
};
