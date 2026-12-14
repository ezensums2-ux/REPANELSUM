import React from 'react';
import main3Bg from '../assets/images/main3-bg.jpg';
import arrowIcon from '../assets/images/icon/arrow.svg';
import './BrandStorySection.css';

export const BrandStorySection: React.FC = () => {
  return (
    <section
      id="section-brand-story"
      className="main3-section"
      style={{ backgroundImage: `url(${main3Bg})` }}
      aria-label="브랜드 스토리 섹션"
    >
      <div className="main3-scrim" aria-hidden="true" />

      <div className="container-grid main3-inner">
        <div className="col-span-6 main3-content">
          <h2 className="main3-title">
            우리는 산업 폐기물을 해체하여
            <br />
            새로운 형태의 지속 가능한 오브제로
            <br />
            재탄생시킵니다.
          </h2>

          <button type="button" className="main3-btn">
            <span>Brand Story</span>
            <img src={arrowIcon} alt="" aria-hidden="true" className="main3-btn-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
};
