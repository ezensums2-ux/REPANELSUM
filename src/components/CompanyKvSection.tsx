import React, { useEffect, useState } from 'react';
import companyKv from '../assets/images/company-kv.jpg';
import { useScrollMenuVisibility } from '../hooks/useScrollMenuVisibility';
import { MenuDrawer } from './MenuDrawer';
import { CompanyStorySection } from './CompanyStorySection';
import { CompanyMaterialSection } from './CompanyMaterialSection';
import { CompanyStrengthsSection } from './CompanyStrengthsSection';
import { Footer } from './Footer';
import './KvSection.css';
import './CompanyKvSection.css';

interface CompanyKvSectionProps {
  onCompanyNavigate: () => void;
  onHomeNavigate: () => void;
  onBrandIntroNavigate: () => void;
  onBusinessNavigate: () => void;
  onBusinessIntroNavigate: () => void;
  onSustainabilityNavigate: () => void;
  onCustomStudioNavigate: () => void;
  onNewsNavigate: () => void;
  onNewsListNavigate: () => void;
  onProjectNavigate: () => void;
  onProjectArchiveNavigate: () => void;
}

export const CompanyKvSection: React.FC<CompanyKvSectionProps> = ({
  onCompanyNavigate,
  onHomeNavigate,
  onBrandIntroNavigate,
  onBusinessNavigate,
  onBusinessIntroNavigate,
  onSustainabilityNavigate,
  onCustomStudioNavigate,
  onNewsNavigate,
  onNewsListNavigate,
  onProjectNavigate,
  onProjectArchiveNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isVisible: menuVisible, isFloating: menuFloating } =
    useScrollMenuVisibility();

  useEffect(() => {
    const handleCompanyHashNavigation = () => {
      if (window.location.hash === '#company-story') {
        document
          .getElementById('section-company-story')
          ?.scrollIntoView({ behavior: 'smooth' });
      } else if (window.location.hash === '#company') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    handleCompanyHashNavigation();
    window.addEventListener('hashchange', handleCompanyHashNavigation);
    return () => window.removeEventListener('hashchange', handleCompanyHashNavigation);
  }, []);

  return (
    <>
      <main id="main-content">
        <section
          id="company-kv"
          className="company-kv-section"
          style={{ backgroundImage: `url(${companyKv})` }}
          aria-label="Company"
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

          <div className="company-kv-copy">
            <h1>우리의 디자인은<br />소재에서 시작됩니다.</h1>
            <p>
              REPANELSUM은 사용을 마친 소재의 색과 질감에서
              <br className="company-kv-desktop-break" />
              새로운 가방의 형태와 쓰임을 발견하는 업사이클링 브랜드입니다.
            </p>
          </div>
        </section>
        <CompanyStorySection />
        <CompanyMaterialSection />
        <CompanyStrengthsSection />
      </main>

      <Footer onNewsNavigate={onNewsNavigate} />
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
