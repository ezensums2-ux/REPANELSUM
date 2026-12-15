import React, { useState } from 'react';
import companyKv from '../assets/images/company-kv.jpg';
import { MenuDrawer } from './MenuDrawer';
import { CompanyStorySection } from './CompanyStorySection';
import { CompanyMaterialSection } from './CompanyMaterialSection';
import { CompanyStrengthsSection } from './CompanyStrengthsSection';
import { Footer } from './Footer';
import './KvSection.css';
import './CompanyKvSection.css';

export const CompanyKvSection: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <main id="main-content">
        <section
          className="company-kv-section"
          style={{ backgroundImage: `url(${companyKv})` }}
          aria-label="Company"
        >
          <button
            type="button"
            className={`kv-menu-btn ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? '메뉴 닫기' : '전체 메뉴 열기'}
            aria-expanded={menuOpen}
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

      <Footer />
      <MenuDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};
