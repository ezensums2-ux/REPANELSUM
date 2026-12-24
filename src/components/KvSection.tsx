import React, { useState } from 'react';
import kvBg from '../assets/images/kv-bg.jpg';
import logoImg from '../assets/images/logo.png';
import { useScrollMenuVisibility } from '../hooks/useScrollMenuVisibility';
import { MenuDrawer } from './MenuDrawer';
import './KvSection.css';

interface KvSectionProps {
  onCompanyNavigate: () => void;
  onHomeNavigate: () => void;
  onBrandIntroNavigate: () => void;
  onBusinessNavigate: () => void;
  onBusinessIntroNavigate: () => void;
  onSustainabilityNavigate: () => void;
  onCustomStudioNavigate: () => void;
  onNewsListNavigate: () => void;
  onProjectNavigate: () => void;
  onProjectArchiveNavigate: () => void;
}

export const KvSection: React.FC<KvSectionProps> = ({
  onCompanyNavigate,
  onHomeNavigate,
  onBrandIntroNavigate,
  onBusinessNavigate,
  onBusinessIntroNavigate,
  onSustainabilityNavigate,
  onCustomStudioNavigate,
  onNewsListNavigate,
  onProjectNavigate,
  onProjectArchiveNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isVisible: menuVisible, isFloating: menuFloating } =
    useScrollMenuVisibility();

  const handleScrollDown = () => {
    const nextSection = document.getElementById('section-brand-value');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
  };

  return (
    <>
      <section
        className="kv-section"
        style={{ backgroundImage: `url(${kvBg})` }}
        aria-label="메인 키비주얼 섹션"
      >
        {/* 오른쪽 상단 메뉴 버튼 (클릭 시 X 모양으로 전환) */}
        <button
          type="button"
          className={[
            'kv-menu-btn',
            menuOpen ? 'is-open' : '',
            menuFloating ? 'is-floating' : '',
            !menuVisible && !menuOpen ? 'is-hidden' : '',
          ].filter(Boolean).join(' ')}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? '메뉴 닫기' : '전체 메뉴 열기'}
          aria-expanded={menuOpen}
          aria-hidden={!menuVisible && !menuOpen}
          tabIndex={!menuVisible && !menuOpen ? -1 : undefined}
        >
          <span className="kv-menu-lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        {/* 정중앙 로고 */}
        <div className="kv-logo-wrap">
          <img
            src={logoImg}
            alt="REPANELSUM"
            className="kv-logo"
          />
        </div>

        {/* 오른쪽 하단 스크롤 안내 텍스트 */}
        <button
          type="button"
          className="kv-scroll-text"
          onClick={handleScrollDown}
        >
          PLEASE SCROLL DOWN
        </button>
      </section>

      <MenuDrawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onCompanyNavigate={onCompanyNavigate}
        onHomeNavigate={onHomeNavigate}
        onBrandIntroNavigate={onBrandIntroNavigate}
        onBusinessNavigate={onBusinessNavigate}
        onBusinessIntroNavigate={onBusinessIntroNavigate}
        onSustainabilityNavigate={onSustainabilityNavigate}
        onCustomStudioNavigate={onCustomStudioNavigate}
        onNewsListNavigate={onNewsListNavigate}
        onProjectNavigate={onProjectNavigate}
        onProjectArchiveNavigate={onProjectArchiveNavigate}
      />
    </>
  );
};
