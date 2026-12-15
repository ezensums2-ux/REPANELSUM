import React from 'react';
import strengthImage1 from '../assets/images/test.jpg';
import strengthImage2 from '../assets/images/test2.jpg';
import strengthImage3 from '../assets/images/test3.jpg';
import './CompanyStrengthsSection.css';

const STRENGTHS = [
  {
    image: strengthImage1,
    alt: '트럭 방수천 업사이클링 소재의 내구성',
    title: '내구성 / 인장강도:',
    before: '트럭 방수천 소재로 일반 캔버스 대비 마찰 강도 ',
    emphasis: '3배',
    after: ' 우수',
  },
  {
    image: strengthImage2,
    alt: '화학 코팅 없이 생활 방수를 지원하는 소재',
    title: '방수력:',
    before: '별도 화학 코팅 없이도 생활 방수 ',
    emphasis: '100%',
    after: ' 지원',
  },
  {
    image: strengthImage3,
    alt: '원단마다 고유한 오염과 스크래치 패턴',
    title: '희소성 (One & Only):',
    before: '원단의 오염도와 스크래치 위치에 따라 세상에 똑같은 패턴 ',
    emphasis: '0개',
    after: '',
  },
];

export const CompanyStrengthsSection: React.FC = () => (
  <section className="company-strengths-section" aria-label="소재의 강점">
    <div className="company-strengths-inner">
      {STRENGTHS.map((strength) => (
        <article className="company-strength" key={strength.title}>
          <img src={strength.image} alt={strength.alt} />
          <p>
            <span>{strength.title} </span>
            {strength.before}
            <strong>{strength.emphasis}</strong>
            {strength.after}
          </p>
        </article>
      ))}
    </div>
  </section>
);