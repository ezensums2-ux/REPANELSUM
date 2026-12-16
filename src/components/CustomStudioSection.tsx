import React from 'react';
import main5Bg from '../assets/images/main5-bg.jpg';
import arrowIcon from '../assets/images/icon/arrow.svg';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CustomStudioSection.css';

interface CustomStudioSectionProps {
  onCustomStudioNavigate: () => void;
}

export const CustomStudioSection: React.FC<CustomStudioSectionProps> = ({
  onCustomStudioNavigate,
}) => {
  const { ref, revealedLineCount } = useScrollReveal<HTMLElement>(2);

  return (
    <section
      id="section-custom-studio"
      ref={ref}
      className="main5-section"
      style={{ backgroundImage: `url(${main5Bg})` }}
      aria-label="나만의 가방 만들기 섹션"
    >
      <div className="main5-scrim" aria-hidden="true" />

      <div className="container-pad main5-inner">
        <h2
          className={`main5-title main5-reveal-text ${revealedLineCount >= 1 ? 'is-visible' : ''}`}
        >
          당신만의 조각으로 완성하는 1-of-1 Bag
        </h2>

        <p
          className={`main5-desc main5-reveal-text ${revealedLineCount >= 2 ? 'is-visible' : ''}`}
        >
          수거된 방수포의 고유한 패턴 그래픽, 가죽의 톤, 웨빙 스트랩을 직접 가상 빌더에서 선택하여
          <br className="main5-br" />
          세상에 오직 하나뿐인 가방을 완성하세요.
        </p>

        <button
          type="button"
          className="main5-btn"
          onClick={onCustomStudioNavigate}
        >
          <span>나만의 가방 만들기</span>
          <img src={arrowIcon} alt="" aria-hidden="true" className="main5-btn-arrow" />
        </button>
      </div>
    </section>
  );
};
