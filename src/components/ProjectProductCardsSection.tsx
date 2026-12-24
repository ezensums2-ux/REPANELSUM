import React from 'react';
import case5Image from '../assets/images/case5.jpg';
import case6Image from '../assets/images/case6.jpg';
import case7Image from '../assets/images/case7.jpg';
import case8Image from '../assets/images/case8.jpg';
import case9Image from '../assets/images/case9.jpg';
import case10Image from '../assets/images/case10.jpg';
import './ProjectProductCardsSection.css';

const PRODUCT_CASES = [
  {
    image: case5Image,
    imageAlt: '폐화물트럭 방수천과 안전벨트로 제작한 백팩과 메신저백',
    keywords: ['#트럭방수천', '#안전벨트'],
    title: ['물류 기업 협업', '임직원 백팩 & 메신저백'],
    description: '폐화물트럭 방수천과 안전벨트 웨빙을 활용한 기능성 가방',
  },
  {
    image: case6Image,
    imageAlt: '폐자전거 튜브를 활용한 롤탑 백팩',
    keywords: ['#트럭방수천', '#자전거튜브'],
    title: ['어반 라이더를 위한', '폐자전거 튜브 롤탑 컬렉션'],
    description: '마모된 자전거 내부튜브 고무의 질감을 살린 방수 백팩',
  },
  {
    image: case7Image,
    imageAlt: '차량 시트 잔여 가죽으로 제작한 토트백',
    keywords: ['#자동차시트', '#가죽업사이클링'],
    title: ['차량 시트 잔여 가죽으로 완성한', '데일리 토트 & 숄더'],
    description: '폐차 시트 가죽의 스티치와 타공 디테일을 재해석한 가방',
  },
  {
    image: case8Image,
    imageAlt: '페스티벌 배너와 타프로 제작한 크로스백',
    keywords: ['#트럭방수천', '#페스티벌배너'],
    title: ['페스티벌 배너 & 타프 업사이클링', '크로스백 컬렉션'],
    description: '축제 폐막 후 수거된 방수천으로 제작한 다채로운 메신저백',
  },
  {
    image: case9Image,
    imageAlt: '차량 내장재와 안전벨트를 결합한 핸드백',
    keywords: ['#자동차시트', '#안전벨트'],
    title: ['차량 내장재와 안전벨트를 결합한', '핸드백 시리즈'],
    description: '메탈릭 실버와 코발트 블루 시트 원단의 구조적 디자인',
  },
  {
    image: case10Image,
    imageAlt: '기업 임직원용 업사이클링 웰컴 키트',
    keywords: ['#트럭방수천', '#안전벨트', '#ESG기프트'],
    title: ['기업 ESG 리미티드 에디션', '비즈니스 기프트 세트'],
    description: '친환경 가치를 담아 제작한 기업 임직원용 웰컴 키트',
  },
];

export const ProjectProductCardsSection: React.FC = () => (
  <section
    className="project-product-cards-section"
    aria-label="업사이클링 제품 사례"
  >
    <div className="project-product-cards-grid">
      {PRODUCT_CASES.map((projectCase) => (
        <article className="project-product-card" key={projectCase.image}>
          <img
            className="project-product-card-image"
            src={projectCase.image}
            alt={projectCase.imageAlt}
          />
          <div className="project-product-card-copy">
            <ul className="project-product-card-keywords" aria-label="키워드">
              {projectCase.keywords.map((keyword) => (
                <li key={keyword}>{keyword}</li>
              ))}
            </ul>
            <h2 className="project-product-card-title">
              {projectCase.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <p className="project-product-card-description">
              {projectCase.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
