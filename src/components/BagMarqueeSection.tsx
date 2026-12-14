import React from 'react';
import bag1 from '../assets/images/bag1.png';
import bag2 from '../assets/images/bag2.png';
import bag3 from '../assets/images/bag3.png';
import bag4 from '../assets/images/bag4.png';
import bag5 from '../assets/images/bag5.png';
import bag6 from '../assets/images/bag6.png';
import bag7 from '../assets/images/bag7.png';
import bag8 from '../assets/images/bag8.png';
import bag9 from '../assets/images/bag9.png';
import bag10 from '../assets/images/bag10.png';
import './BagMarqueeSection.css';

const BAG_IMAGES = [
  { src: bag1, alt: 'REPANELSUM 기업 협업 업사이클링 가방 01' },
  { src: bag2, alt: 'REPANELSUM 기업 협업 업사이클링 가방 02' },
  { src: bag3, alt: 'REPANELSUM 기업 협업 업사이클링 가방 03' },
  { src: bag4, alt: 'REPANELSUM 기업 협업 업사이클링 가방 04' },
  { src: bag5, alt: 'REPANELSUM 기업 협업 업사이클링 가방 05' },
  { src: bag6, alt: 'REPANELSUM 기업 협업 업사이클링 가방 06' },
  { src: bag7, alt: 'REPANELSUM 기업 협업 업사이클링 가방 07' },
  { src: bag8, alt: 'REPANELSUM 기업 협업 업사이클링 가방 08' },
  { src: bag9, alt: 'REPANELSUM 기업 협업 업사이클링 가방 09' },
  { src: bag10, alt: 'REPANELSUM 기업 협업 업사이클링 가방 10' },
];

export const BagMarqueeSection: React.FC = () => {
  return (
    <section
      id="section-bag-marquee"
      className="marquee-section"
      aria-label="산업과 디자인의 만남, 기업 협업 프로젝트"
    >
      <div className="container-grid">
        <div className="col-span-12 marquee-header">
          <h2 className="marquee-title">산업과 디자인의 만남, 기업 협업 프로젝트</h2>
        </div>
      </div>

      {/* 오른쪽에서 왼쪽으로 무한 슬라이드 */}
      <div className="marquee-viewport">
        <div className="marquee-track">
          <div className="marquee-group">
            {BAG_IMAGES.map((bag, idx) => (
              <div key={`g1-${idx}`} className="marquee-item">
                <img src={bag.src} alt={bag.alt} className="marquee-bag-img" />
              </div>
            ))}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {BAG_IMAGES.map((bag, idx) => (
              <div key={`g2-${idx}`} className="marquee-item">
                <img src={bag.src} alt="" className="marquee-bag-img" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
