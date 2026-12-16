import React from 'react';
import thinkImage from '../assets/images/THINK.jpg';
import designImage from '../assets/images/DESIGN.jpg';
import makeImage from '../assets/images/MAKE.jpg';
import valueImage from '../assets/images/VALUE.jpg';
import './CompanyStorySection.css';

const STORIES = [
  {
    name: 'RE:THINK',
    title: '다시 생각하다',
    description: '버려진 소재를 폐기물이 아닌 새로운 가능성으로 바라봅니다.',
    image: thinkImage,
    imageAlt: '새로운 가능성을 찾아가는 소재',
    imageSide: 'left',
  },
  {
    name: 'RE:DESIGN',
    title: '다시 디자인하다',
    description: '소재의 흔적과 개성을 새로운 디자인으로 표현합니다.',
    image: designImage,
    imageAlt: '소재를 재단하고 디자인하는 과정',
    imageSide: 'right',
  },
  {
    name: 'RE:MAKE',
    title: '다시 만들다',
    description: '기존 소재에 새로운 기능과 쓰임을 부여합니다.',
    image: makeImage,
    imageAlt: '새로운 쓰임을 위해 소재를 다시 만드는 과정',
    imageSide: 'left',
  },
  {
    name: 'RE:VALUE',
    title: '새로운 가치를 더하다',
    description: '환경과 사람을 연결하는 지속가능한 가치를 만듭니다.',
    image: valueImage,
    imageAlt: '새로운 가치를 담은 업사이클링 가방',
    imageSide: 'right',
  },
] as const;

export const CompanyStorySection: React.FC = () => (
  <section
    id="section-company-story"
    className="company-story-section"
    aria-labelledby="company-story-title"
  >
    <div className="company-story-inner">
      <h2 id="company-story-title">버려진 것의 가치를 다시 생각합니다.</h2>
      <div className="company-story-list">
        {STORIES.map((story) => (
          <article
            key={story.name}
            className={`company-story-row company-story-row-${story.imageSide}`}
          >
            <figure className="company-story-image">
              <img src={story.image} alt={story.imageAlt} />
            </figure>
            <div className="company-story-copy">
              <h3>{story.name}</h3>
              <h4>{story.title}</h4>
              <p>{story.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
