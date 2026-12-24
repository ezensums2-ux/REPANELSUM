import React from 'react';
import environmentImage from '../assets/images/ENVIRONMENT.jpg';
import socialImage from '../assets/images/SOCIAL.jpg';
import governanceImage from '../assets/images/GOVERNANCE.jpg';
import './SustainabilityValuesSection.css';

const VALUES = [
  {
    image: environmentImage,
    alt: '재활용을 기다리는 산업용 폐소재',
    category: 'ENVIRONMENT',
    title: '환경적 책임',
    description: '폐자원 활용과 자원순환을 통한 환경적 부담 감소',
  },
  {
    image: socialImage,
    alt: '업사이클링 소재를 함께 재단하는 작업자들',
    category: 'SOCIAL',
    title: '사회적 가치',
    description: '지속가능한 소비문화와 사회적 가치 확산',
  },
  {
    image: governanceImage,
    alt: '업사이클링 제품과 기록물이 놓인 작업 공간',
    category: 'GOVERNANCE',
    title: '책임 있는 경영',
    description: '투명하고 윤리적인 기업 운영 추구',
  },
];

export const SustainabilityValuesSection: React.FC = () => (
  <section
    id="sustainability-values"
    className="sustainability-values-section"
    aria-labelledby="sustainability-values-title"
  >
    <div className="sustainability-values-inner">
      <h2 id="sustainability-values-title">OUR SUSTAINABLE VALUES</h2>
      <p>REPANELSUM이 추구하는 세 가지 가치</p>
      <div className="sustainability-values-grid">
        {VALUES.map(({ image, alt, category, title, description }) => (
          <article className="sustainability-value-card" key={category}>
            <img src={image} alt={alt} />
            <div className="sustainability-value-copy">
              <strong>{category}</strong>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
