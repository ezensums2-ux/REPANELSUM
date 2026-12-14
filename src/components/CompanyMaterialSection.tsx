import React, { useState } from 'react';
import yellowBags from '../assets/images/Yellow3bag.jpg';
import markLine1 from '../assets/images/icon/Mark-line1.svg';
import markLine2 from '../assets/images/icon/Mark-line2.svg';
import markLine3 from '../assets/images/icon/Mark-line3.svg';
import markLine4 from '../assets/images/icon/Mark-line4.svg';
import './CompanyMaterialSection.css';

const MATERIAL_MARKERS = [
  {
    image: markLine1,
    className: 'company-material-mark-1',
    order: 2,
    material: '자동차 안전벨트',
    percentage: '15%',
    detail: '스트랩 · 고강도 하중 지지',
  },
  {
    image: markLine2,
    className: 'company-material-mark-2',
    order: 4,
    material: '자동차 시트 원단',
    percentage: '15%',
    detail: '스트랩 · 고내구성 난연·방오 소재',
  },
  {
    image: markLine3,
    className: 'company-material-mark-3',
    order: 3,
    material: '자전거 내부 튜브',
    percentage: '10%',
    detail: '엣지 마감 · 충격 및 마찰 보호',
  },
  {
    image: markLine4,
    className: 'company-material-mark-4',
    order: 1,
    material: '화물트럭 방수천',
    percentage: '60%',
    detail: '메인 겉감 · 100% 생활 방수',
  },
];

export const CompanyMaterialSection: React.FC = () => {
  const [activeMarker, setActiveMarker] = useState<number | null>(null);

  return (
    <section className="company-material-section" aria-labelledby="company-material-title">
      <div className="company-material-inner">
        <h2 id="company-material-title">버려진 모빌리티 자원의 완벽한 해부</h2>
        <p className="company-material-intro">
          도로 위를 달리던 4가지 산업 폐기물이 만나, 가장 견고한 하나의 가방으로 완성됩니다.
        </p>
        <figure className="company-material-figure">
          <div className="company-material-product-frame">
            <img
              className="company-material-product"
              src={yellowBags}
              alt="업사이클링 소재로 제작한 백팩, 크로스백, 토트백"
            />
            {MATERIAL_MARKERS.map((marker, index) => (
              <button
                key={marker.className}
                type="button"
                className={`company-material-image-number company-material-image-number-${marker.order}${
                  activeMarker === index ? ' is-active' : ''
                }`}
                aria-label={`${String(marker.order).padStart(2, '0')} ${marker.material}`}
                aria-pressed={activeMarker === index}
                onClick={() => setActiveMarker(index)}
              >
                {String(marker.order).padStart(2, '0')}
              </button>
            ))}
          </div>
          {MATERIAL_MARKERS.map((marker, index) => (
            <React.Fragment key={marker.className}>
              <img
                className={`company-material-marker ${marker.className}`}
                src={marker.image}
                alt=""
                aria-hidden="true"
              />
              <button
                type="button"
                className={`company-material-label company-material-label-${index + 1}${
                  activeMarker === index ? ' is-active' : ''
                }`}
                aria-pressed={activeMarker === index}
                onMouseEnter={() => setActiveMarker(index)}
                onMouseLeave={() =>
                  setActiveMarker((current) => (current === index ? null : current))
                }
                onClick={() => setActiveMarker(index)}
              >
                <span className="company-material-number">
                  {String(marker.order).padStart(2, '0')}
                </span>
                <span className="company-material-label-copy">
                  <span className="company-material-label-title">
                    {marker.material} <strong>{marker.percentage}</strong>
                  </span>
                  <small>{marker.detail}</small>
                </span>
              </button>
            </React.Fragment>
          ))}
        </figure>
      </div>
    </section>
  );
};
