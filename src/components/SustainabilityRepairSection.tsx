import React from 'react';
import repairImage from '../assets/images/as.jpg';
import takeBackImage from '../assets/images/Compensation.jpg';
import './SustainabilityRepairSection.css';

const PROGRAMS = [
  {
    image: repairImage,
    alt: '가방 수선 서비스',
    title: '무상·유상 수선 케어',
    description:
      '오래 사용하여 마모된 안전벨트 스트랩, 버클, 지퍼 등 부자재를 교체해 가방의 수명을 연장하는 전용 리페어 서비스 안내를 제공합니다.',
  },
  {
    image: takeBackImage,
    alt: '노후 제품 회수 보상 제도',
    title: '노후 제품 회수 보상 제도',
    description:
      '수명을 다한 리패널썸 제품을 회수하여 원단을 해체해 부자재로 재활용하고, 반납 고객에게는 신규 제품 구매 바우처를 제공합니다.',
  },
];

export const SustainabilityRepairSection: React.FC = () => (
  <section
    className="sustainability-repair-section"
    aria-labelledby="sustainability-repair-title"
  >
    <div className="sustainability-repair-inner">
      <h2 id="sustainability-repair-title">끝까지 책임지는 제품 수선 및 회수 프로그램</h2>
      <div className="sustainability-repair-programs">
        {PROGRAMS.map(({ image, alt, title, description }) => (
          <article className="sustainability-repair-program" key={title}>
            <img src={image} alt={alt} />
            <div className="sustainability-repair-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
