import React from 'react';
import blueBag from '../assets/images/blue-bag.jpg';
import orangeBag from '../assets/images/orange-bag.jpg';
import yellowBag from '../assets/images/yellow-bag.jpg';
import './BusinessArchiveSection.css';

const PARTNER_STEPS = [
  {
    title: '자재 진단 및 수거',
    description: '파트너사 배출 폐자원의 물성 테스트 및 수거 설계',
  },
  {
    title: '전용 패턴 및 샘플링',
    description: '브랜드 아이덴티티를 반영한 1:1 제품 디자인',
  },
  {
    title: '양산 및 임팩트 리포트',
    description: '시리얼 넘버 부여 및 탄소 저감 데이터 제공',
  },
];

export const BusinessArchiveSection: React.FC = () => (
  <section className="business-archive-section" aria-labelledby="business-archive-title">
    <div className="business-archive-inner">
      <h2 id="business-archive-title">
        기업의 산업 폐자원을 가장 견고하고 감각적인 브랜드 자산으로 전환합니다
      </h2>
      <p className="business-archive-intro">
        고유 시리얼을 품은 리패널썸 오리지널 아카이브부터 파트너사의 산업 폐자원을 활용한 맞춤형 제작까지
      </p>
      <div className="business-archive-gallery">
        <img
          className="business-archive-blue"
          src={blueBag}
          alt="리패널썸 오리지널 블루 가방"
        />
        <div className="business-archive-side">
          <img src={orangeBag} alt="산업 폐자원으로 제작한 오렌지 가방" />
          <img src={yellowBag} alt="산업 폐자원으로 제작한 옐로 가방" />
        </div>
      </div>
      <ol id="business-partner-steps" className="business-partner-steps">
        {PARTNER_STEPS.map((step, index) => (
          <li className="business-partner-step" key={step.title}>
            <span className="business-partner-number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="business-partner-copy">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
