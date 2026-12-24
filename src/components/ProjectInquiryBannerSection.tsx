import React from 'react';
import arrowIcon from '../assets/images/icon/arrow.svg';
import './ProjectInquiryBannerSection.css';

export const ProjectInquiryBannerSection: React.FC = () => (
  <section
    className="project-inquiry-banner"
    aria-labelledby="project-inquiry-banner-title"
  >
    <div className="project-inquiry-banner-content">
      <div className="project-inquiry-banner-copy">
        <h2 id="project-inquiry-banner-title">
          우리 회사의 폐자재로도
          <br />
          새로운 프로젝트를 시작할 수 있을까요?
        </h2>
        <p>
          폐방수천, 유니폼, 현수막, 시트 원단 등 물성 진단부터 디자인
          샘플링까지 맞춤 제안해 드립니다.
        </p>
      </div>
      <button type="button" className="project-inquiry-banner-button">
        <span>기업 협업 문의하기</span>
        <img src={arrowIcon} alt="" aria-hidden="true" />
      </button>
    </div>
  </section>
);
