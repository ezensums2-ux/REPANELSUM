import React from 'react';
import footerBg from '../assets/images/footer-bg.png';
import homeIcon from '../assets/images/icon/HOME.svg';
import youtubeIcon from '../assets/images/icon/youtube.svg';
import instagramIcon from '../assets/images/icon/instagram.svg';
import facebookIcon from '../assets/images/icon/Facebook.svg';
import './Footer.css';

const TOP_NAV_LINKS = [
  { label: 'HOME', targetId: 'home', icon: homeIcon },
  { label: '·COMPANY', targetId: 'company' },
  { label: '·BUSINESS', targetId: 'business' },
  { label: '·PROJECT', targetId: 'section-bag-marquee' },
  { label: '·CUSTOM STUDIO', targetId: 'custom-studio' },
];

const POLICY_LINKS = [
  { label: '공지·소식', targetId: 'news' },
  { label: '·문의하기', targetId: 'custom-studio' },
  { label: '·이용약관', targetId: 'terms-kv' },
  { label: '·개인정보처리방침', targetId: 'privacy-kv' },
];

interface FooterProps {
  onNewsNavigate: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNewsNavigate }) => {
  const handleLinkClick = (targetId: string) => {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    if (targetId === 'home') {
      if (window.location.hash) window.location.hash = '';
      scrollToTop();
      return;
    }

    if (targetId === 'company') {
      if (window.location.hash === '#company') {
        scrollToTop();
        return;
      }
      window.location.hash = targetId;
      window.requestAnimationFrame(scrollToTop);
      return;
    }
    if (targetId === 'news') {
      onNewsNavigate();
      return;
    }
    if (targetId === 'business' || targetId === 'custom-studio') {
      if (window.location.hash === `#${targetId}`) {
        scrollToTop();
        return;
      }
      window.location.hash = targetId;
      window.requestAnimationFrame(scrollToTop);
      return;
    }

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (targetId === 'section-bag-marquee' && window.location.hash) {
      window.addEventListener(
        'hashchange',
        () => {
          window.requestAnimationFrame(() => {
            document
              .getElementById(targetId)
              ?.scrollIntoView({ behavior: 'smooth' });
          });
        },
        { once: true },
      );
      window.location.hash = '';
      return;
    }

    scrollToTop();
  };

  return (
    <footer className="site-footer" aria-label="푸터">
      {/* 하단 가운데 배치 배경 이미지 */}
      <img
        src={footerBg}
        alt=""
        aria-hidden="true"
        className="footer-bg-img"
      />

      {/* 이미지 위 그라데이션 (400px 기준 200px(50%)부터 아래로 #000000 100% -> 0%) */}
      <div className="footer-gradient-overlay" aria-hidden="true" />

      {/* 푸터 내부 콘텐츠 (12컬럼 Stretch / 마진 240 / 거터 24) */}
      <div className="container-grid footer-inner">
        {/* 왼쪽 정렬 영역 */}
        <div className="col-span-6 footer-left">
          <address className="footer-info-list">
            <p>서울특별시 성동구 리패널로 27, 1층</p>
            <p>02-0000-0000</p>
            <p>contact@repanelsum.example</p>
            <p>사업자등록번호 000-00-00000</p>
          </address>

          <div className="footer-sns-row">
            <a href="#youtube" className="footer-sns-link" aria-label="YouTube">
              <img src={youtubeIcon} alt="YouTube" className="footer-sns-icon" />
            </a>
            <a href="#instagram" className="footer-sns-link" aria-label="Instagram">
              <img src={instagramIcon} alt="Instagram" className="footer-sns-icon" />
            </a>
            <a href="#facebook" className="footer-sns-link" aria-label="Facebook">
              <img src={facebookIcon} alt="Facebook" className="footer-sns-icon" />
            </a>
          </div>
        </div>

        {/* 오른쪽 정렬 영역 */}
        <div className="col-span-6 footer-right">
          <nav className="footer-nav-row" aria-label="푸터 메뉴">
            {TOP_NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`footer-text-btn ${'icon' in item ? 'footer-home-btn' : ''}`}
                onClick={() => handleLinkClick(item.targetId)}
              >
                {'icon' in item && (
                  <img src={item.icon} alt="" className="footer-home-icon" />
                )}
                {item.label}
              </button>
            ))}
          </nav>

          <nav className="footer-policy-row" aria-label="안내 및 약관">
            {POLICY_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                className="footer-text-btn"
                onClick={() => handleLinkClick(item.targetId)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <p className="footer-copyright">© 2026 REPANELSUM. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
