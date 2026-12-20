import React from 'react';
import businessBanner from '../assets/images/BUSINESS_Banner.jpg';
import arrowIcon from '../assets/images/icon/arrow.svg';
import './BusinessBannerSection.css';

const scrollToSection = (sectionId: string) => {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
};

export const BusinessBannerSection: React.FC = () => (
  <section
    className="business-banner-section"
    style={{ backgroundImage: `url(${businessBanner})` }}
    aria-label="기업 협업 및 ESG 임팩트 안내"
  >
    <div className="business-banner-content">
      <h2>
        귀사의 산업 폐자원을
        <br />
        가장 가치 있는 브랜드 자산으로 전환하세요.
      </h2>
      <div className="business-banner-actions">
        <button
          type="button"
          className="business-banner-button business-banner-button-primary"
          onClick={() => scrollToSection('business-partner-steps')}
        >
          <span>B2B 협업 및 제작 문의</span>
          <img src={arrowIcon} alt="" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="business-banner-button business-banner-button-secondary"
          onClick={() => scrollToSection('business-process-section')}
        >
          <span>ESG 임팩트 자세히 보기</span>
          <img src={arrowIcon} alt="" aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>
);
