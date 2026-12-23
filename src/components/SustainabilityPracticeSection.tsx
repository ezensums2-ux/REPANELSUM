import React from 'react';
import environmentImage from '../assets/images/ENVIRONMENT2.jpg';
import socialImage from '../assets/images/SOCIAL2.jpg';
import governanceImage from '../assets/images/GOVERNANCE2.jpg';
import './SustainabilityPracticeSection.css';

const PRACTICES = [
  {
    image: environmentImage,
    alt: '친환경 순환 공정',
    category: 'ENVIRONMENT',
    title: '친환경 순환 공정',
    description:
      '유해 화학 세제를 배제한 고압 스팀 세척과 오폐수 정화 순환 시스템을 운영합니다. 재단 후 남는 자투리 원단까지 키링·라벨·패키징 스트랩으로 100% 전환해 공정 내 폐기물 제로(Zero-Waste)를 실현합니다.',
  },
  {
    image: socialImage,
    alt: '지역 장인 파트너십과 상생',
    category: 'SOCIAL',
    title: '지역 장인 파트너십과 상생',
    description:
      '숙련된 국내 봉제 장인 및 지역 자활 공방과의 공정한 협업을 통해 일자리를 창출하고 제조 기술을 계승합니다. 또한 B2B 파트너사와 함께 산업 폐자재 기부·업사이클링 캠페인을 전개합니다.',
  },
  {
    image: governanceImage,
    alt: '원단 이력 추적 시스템',
    category: 'GOVERNANCE',
    title: '원단 이력 추적 시스템',
    description:
      '모든 제품 내부에 부착된 고유 시리얼 라벨을 통해 원단의 수거처, 제작 일자, 탄소 저감 기여도를 투명하게 공개하며, 윤리적 원재료 조달 기준을 준수합니다.',
  },
];

export const SustainabilityPracticeSection: React.FC = () => (
  <section
    className="sustainability-practice-section"
    aria-labelledby="sustainability-practice-title"
  >
    <div className="sustainability-practice-inner">
      <h2 id="sustainability-practice-title">지속가능한 내일을 만드는 리패널썸의 실천</h2>
      <hr className="sustainability-practice-divider" />
      <div className="sustainability-practice-list">
        {PRACTICES.map(({ image, alt, category, title, description }, index) => (
          <React.Fragment key={category}>
            <article className="sustainability-practice-item">
              <img src={image} alt={alt} />
              <div className="sustainability-practice-copy">
                <strong>{category}</strong>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
            {index < PRACTICES.length - 1 && (
              <hr className="sustainability-practice-divider" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);
