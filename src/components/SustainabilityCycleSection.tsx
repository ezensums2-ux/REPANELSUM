import React from 'react';
import sustainabilityLogo from '../assets/images/ESG-logo.png';
import lineImage from '../assets/images/icon/Line.svg';
import './SustainabilityCycleSection.css';

const STEPS = [
  { number: '01', title: 'COLLECT', label: '소재 수거', color: '#D59902', line: 'top' },
  { number: '02', title: 'REDESIGN', label: '재설계', color: '#002BC8', line: 'upper-right' },
  { number: '03', title: 'REMAKE', label: '제품 제작', color: '#F85301', line: 'lower-right' },
  { number: '04', title: 'REUSE', label: '제품 사용', color: '#02510D', line: 'lower-left' },
  { number: '05', title: 'RECOVER', label: '회수 · 재활용', color: '#353535', line: 'upper-left' },
];

export const SustainabilityCycleSection: React.FC = () => (
  <section className="sustainability-cycle-section" aria-labelledby="sustainability-cycle-title">
    <div className="sustainability-cycle-inner">
      <h2 id="sustainability-cycle-title">NOT THE END, BUT A NEW BEGINNING</h2>
      <p>끝이 아닌, 새로운 시작</p>

      <div className="sustainability-cycle-diagram">
        <img
          className="sustainability-cycle-logo"
          src={sustainabilityLogo}
          alt="REPANELSUM 순환 로고"
        />
        {STEPS.map(({ number, title, label, color, line }) => (
          <article
            className={`sustainability-cycle-step sustainability-cycle-step-${number}`}
            key={number}
          >
            <img
              className={`sustainability-cycle-line sustainability-cycle-line-${line}`}
              src={lineImage}
              alt=""
              aria-hidden="true"
            />
            <span className="sustainability-cycle-number" style={{ color }}>
              {number}
            </span>
            <h3>{title}</h3>
            <p>{label}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
