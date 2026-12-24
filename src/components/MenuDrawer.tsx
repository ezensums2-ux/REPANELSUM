import React, { useEffect } from 'react';
import menuBg from '../assets/images/menu-bg.jpg';
import homeIcon from '../assets/images/icon/HOME.svg';
import './MenuDrawer.css';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onHomeNavigate?: () => void;
  onCompanyNavigate?: () => void;
  onBrandIntroNavigate?: () => void;
  onBusinessNavigate?: () => void;
  onBusinessIntroNavigate?: () => void;
  onSustainabilityNavigate?: () => void;
  onCustomStudioNavigate?: () => void;
  onNewsListNavigate?: () => void;
  onProjectNavigate?: () => void;
  onProjectArchiveNavigate?: () => void;
}

const MENU_GROUPS = [
  {
    num: '01',
    title: 'COMPANY',
    color: '#D59902',
    items: ['브랜드 소개', '공지 · 소식'],
  },
  {
    num: '02',
    title: 'BUSINESS',
    color: '#002BC8',
    items: ['사업 소개', '지속가능경영'],
  },
  {
    num: '03',
    title: 'PROJECT',
    color: '#F85301',
    items: ['업사이클링 사례', '기업 협업 문의'],
  },
  {
    num: '04',
    title: 'CUSTOM STUDIO',
    color: '#02510D',
    items: ['나만의 가방 만들기', '개인 제작 문의'],
  },
];

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  onClose,
  onHomeNavigate,
  onCompanyNavigate,
  onBrandIntroNavigate,
  onBusinessNavigate,
  onBusinessIntroNavigate,
  onSustainabilityNavigate,
  onCustomStudioNavigate,
  onNewsListNavigate,
  onProjectNavigate,
  onProjectArchiveNavigate,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <section
      className="menu-section-overlay"
      style={{ backgroundImage: `url(${menuBg})` }}
      role="dialog"
      aria-modal="true"
      aria-label="전체 메뉴"
    >
      <div className="menu-shell">
        <button
          type="button"
          className="menu-home-btn"
          onClick={() => {
            onClose();
            onHomeNavigate?.();
          }}
        >
          <img src={homeIcon} alt="" className="menu-home-icon" />
          HOME
        </button>

        {/* 섹션 가운데(가로·세로 중앙) 배치된 4대 메뉴 */}
        <div className="menu-center-stage">
          <nav className="menu-columns-grid" aria-label="주 메뉴">
            {MENU_GROUPS.map((group) => (
              <div key={group.num} className="menu-col">
                <span className="menu-col-num">{group.num}</span>
                <button
                  type="button"
                  className="menu-col-title-btn"
                  style={{ color: group.color }}
                  onClick={() => {
                    if (group.title === 'COMPANY') onCompanyNavigate?.();
                    if (group.title === 'BUSINESS') onBusinessNavigate?.();
                    if (group.title === 'PROJECT') onProjectNavigate?.();
                    if (group.title === 'CUSTOM STUDIO') onCustomStudioNavigate?.();
                    onClose();
                  }}
                >
                  {group.title}
                </button>
                <span className="menu-col-line" aria-hidden="true" />
                <ul className="menu-col-sublist">
                  {group.items.map((sub) => (
                    <li key={sub}>
                      <button
                        type="button"
                        className="menu-col-sublink"
                        onClick={() => {
                          if (sub === '브랜드 소개') onBrandIntroNavigate?.();
                          if (sub === '공지 · 소식') onNewsListNavigate?.();
                          if (sub === '사업 소개') onBusinessIntroNavigate?.();
                          if (sub === '지속가능경영') onSustainabilityNavigate?.();
                          if (sub === '업사이클링 사례') onProjectArchiveNavigate?.();
                          if (sub === '나만의 가방 만들기') onCustomStudioNavigate?.();
                          onClose();
                        }}
                      >
                        {sub}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* 섹션 최하단 배치: 1440px 선 + 오른쪽 하단 버튼 두 개 */}
        <div className="menu-bottom-area">
          <div className="menu-bottom-divider" aria-hidden="true" />
          <div className="menu-bottom-actions">
            <button
              type="button"
              className="menu-action-btn"
              onClick={() => {
                onClose();
                onNewsListNavigate?.();
              }}
            >
              공지 · 소식
            </button>
            <button type="button" className="menu-action-btn" onClick={onClose}>
              문의하기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
