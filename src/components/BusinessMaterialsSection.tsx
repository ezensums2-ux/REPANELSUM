import React from 'react';
import material1 from '../assets/images/Material1.jpg';
import material2 from '../assets/images/Material2.jpg';
import material3 from '../assets/images/Material3.jpg';
import material4 from '../assets/images/Material4.jpg';
import './BusinessMaterialsSection.css';

const MATERIALS = [
  {
    image: material1,
    title: '화물트럭 방수천',
    description: '고강도 방수·방오 기능 및 도로 위 에이징 패턴을 지닌 메인 겉감 소재',
  },
  {
    image: material2,
    title: '자전거 내부튜브',
    description: '뛰어난 탄성과 방수성을 지닌 모서리 파이핑 및 바닥면 충격 보호 마감 소재',
  },
  {
    image: material3,
    title: '자동차 시트원단',
    description: '마찰과 오염에 강하고 부드러운 터치감을 제공하는 내부 안감 및 패딩 소재',
  },
  {
    image: material4,
    title: '자동차 안전벨트',
    description: '수 톤의 인장 하중을 견디는 고밀도 직조 스트랩 및 하중 지지 웨빙 소재',
  },
];

export const BusinessMaterialsSection: React.FC = () => (
  <section
    id="business-materials-section"
    className="business-materials-section"
    aria-labelledby="business-materials-title"
  >
    <div className="business-materials-inner">
      <h2 id="business-materials-title">가방의 시작이 되는 네가지 소재</h2>
      <div className="business-materials-grid">
        {MATERIALS.map(({ image, title, description }) => (
          <figure className="business-material-card" key={image} tabIndex={0}>
            <img src={image} alt={`${title} 소재`} />
            <figcaption className="business-material-overlay">
              <h3>{title}</h3>
              <span className="business-material-divider" aria-hidden="true" />
              <p>{description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
