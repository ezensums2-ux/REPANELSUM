import React, { useState } from 'react';
import businessKv from '../assets/images/BUSINESS_KV.jpg';
import { useScrollMenuVisibility } from '../hooks/useScrollMenuVisibility';
import { MenuDrawer } from './MenuDrawer';
import './KvSection.css';
import './BusinessKvSection.css';

export interface BusinessKvNavigationProps {
  onCompanyNavigate: () => void;
  onHomeNavigate: () => void;
  onBrandIntroNavigate: () => void;
  onBusinessNavigate: () => void;
  onBusinessIntroNavigate: () => void;
  onSustainabilityNavigate: () => void;
  onCustomStudioNavigate: () => void;
  onNewsNavigate: () => void;
}

interface BusinessKvSectionProps extends BusinessKvNavigationProps {
  title: string;
  description: string;
  ariaLabel: string;
}

export const BusinessKvSection: React.FC<BusinessKvSectionProps> = ({
  title,
  description,
  ariaLabel,
  onCompanyNavigate,
  onHomeNavigate,
  onBrandIntroNavigate,
  onBusinessNavigate,
  onBusinessIntroNavigate,
  onSustainabilityNavigate,
  onCustomStudioNavigate,
  onNewsNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isVisible: menuVisible, isFloating: menuFloating } =
    useScrollMenuVisibility();

  return (
    <>
      <section
        className="business-kv-section"
        style={{ backgroundImage: `url(${businessKv})` }}
        aria-label={ariaLabel}
      >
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

        <div className="business-kv-copy">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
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
        onNewsNavigate={onNewsNavigate}
      />
    </>
  );
};
