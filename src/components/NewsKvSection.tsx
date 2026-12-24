import React, { useEffect, useState } from 'react';
import companyKv from '../assets/images/company-kv.jpg';
import newsImage from '../assets/images/NEWS.jpg';
import newsImage2 from '../assets/images/NEWS2.jpg';
import lessThanIcon from '../assets/images/icon/less-than.svg';
import greaterThanIcon from '../assets/images/icon/greater-than.svg';
import { useScrollMenuVisibility } from '../hooks/useScrollMenuVisibility';
import { MenuDrawer } from './MenuDrawer';
import { Footer } from './Footer';
import type { NewsArticleId } from './NewsArticleSection';
import './KvSection.css';
import './CompanyKvSection.css';
import './NewsKvSection.css';

const NEWS_CATEGORIES = ['ALL', 'PROJECT', 'COLLECTION', 'PRESS', 'NOTICE'];
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];
const STUDIO_Y_ARTICLE_TITLE =
  'REPANELSUM × STUDIO Y: 강인한 소재와 섬세한 디자인의 만남, 우먼즈 캡슐 컬렉션';
const STRAP_TEST_ARTICLE_TITLE =
  '폐자동차 안전벨트와 시트 원단을 활용한 스트랩 내구성 테스트 보고서';
const CASUAL_COLLECTION_ARTICLE_TITLE =
  '백팩부터 메신저백까지, 일상을 함께하는 모빌리티 자원 순환 2026 캐주얼 에디션 출시';
const PRESS_ARTICLE_TITLE =
  '업사이클링 브랜드 REPANELSUM, 글로벌 지속 가능 디자인 포럼 참가';
const NOTICE_ARTICLE_TITLE =
  '[공지] 연말 배송 일정 및 고객 서비스 운영 안내';

const FEATURED_NEWS = [
  {
    image: newsImage,
    category: 'PROJECT',
    title: STUDIO_Y_ARTICLE_TITLE,
    date: '2026.12.03',
  },
  {
    image: newsImage2,
    category: 'COLLECTION',
    title: CASUAL_COLLECTION_ARTICLE_TITLE,
    date: '2026.11.27',
  },
];

const NEWS_LIST = [
  {
    category: 'PRESS',
    title: PRESS_ARTICLE_TITLE,
    date: '2026.11.18',
  },
  {
    category: 'NOTICE',
    title: NOTICE_ARTICLE_TITLE,
    date: '2026.11.10',
  },
  {
    category: 'PROJECT',
    title: STRAP_TEST_ARTICLE_TITLE,
    date: '2026.11.02',
  },
];

interface NewsKvSectionProps {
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
  onProjectArticleNavigate: (articleId: NewsArticleId) => void;
  selectedCategory: NewsCategory;
  onCategoryChange: (category: NewsCategory) => void;
}

export const NewsKvSection: React.FC<NewsKvSectionProps> = ({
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
  onProjectArticleNavigate,
  selectedCategory,
  onCategoryChange,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isVisible: menuVisible, isFloating: menuFloating } =
    useScrollMenuVisibility();
  const featuredNews = selectedCategory === 'ALL' ? FEATURED_NEWS : [];
  const newsList =
    selectedCategory === 'ALL'
      ? NEWS_LIST
      : [
          ...FEATURED_NEWS.filter(
            (item) => item.category === selectedCategory,
          ).map(({ category, title, date }) => ({ category, title, date })),
          ...NEWS_LIST.filter((item) => item.category === selectedCategory),
        ];

  useEffect(() => {
    if (window.location.hash === '#news-list') {
      document.getElementById('news-list')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, []);

  return (
    <>
      <main id="main-content">
        <section
          id="news-kv"
          className="company-kv-section"
          style={{ backgroundImage: `url(${companyKv})` }}
          aria-label="공지 및 소식"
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
            <h1>STORIES &amp; NEWS</h1>
            <p>새로운 컬렉션 출시부터 프로젝트 소식까지 한곳에서 만나보세요.</p>
          </div>
        </section>

        <nav className="news-category-tabs" aria-label="소식 카테고리">
          {NEWS_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`news-category-tab ${selectedCategory === category ? 'is-active' : ''}`}
              aria-pressed={selectedCategory === category}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        <section id="news-list" className="news-content" aria-label="소식 목록">
          {featuredNews.length > 0 && (
            <div className="news-featured-grid">
              {featuredNews.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  className="news-feature-card"
                  aria-label={`${item.title} (${item.date})`}
                  onClick={() => {
                    if (item.title === STUDIO_Y_ARTICLE_TITLE) {
                      onProjectArticleNavigate('studio-y-capsule');
                    } else if (item.title === CASUAL_COLLECTION_ARTICLE_TITLE) {
                      onProjectArticleNavigate('casual-collection');
                    }
                  }}
                >
                  <img src={item.image} alt="" className="news-feature-image" />
                  <span className="news-item-details">
                    <span className="news-category-badge">{item.category}</span>
                    <span className="news-feature-title">{item.title}</span>
                    <span className="news-item-date">{item.date}</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {newsList.length > 0 && (
            <div
              className={`news-list ${featuredNews.length > 0 ? 'has-featured' : ''}`}
            >
              {newsList.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  className={`news-list-item news-list-item--${item.category.toLowerCase()}`}
                  aria-label={`${item.category}: ${item.title} (${item.date})`}
                  onClick={() => {
                    if (item.title === STUDIO_Y_ARTICLE_TITLE) {
                      onProjectArticleNavigate('studio-y-capsule');
                    } else if (item.title === STRAP_TEST_ARTICLE_TITLE) {
                      onProjectArticleNavigate('strap-test');
                    } else if (item.title === CASUAL_COLLECTION_ARTICLE_TITLE) {
                      onProjectArticleNavigate('casual-collection');
                    } else if (item.title === PRESS_ARTICLE_TITLE) {
                      onProjectArticleNavigate('press-forum');
                    } else if (item.title === NOTICE_ARTICLE_TITLE) {
                      onProjectArticleNavigate('notice-year-end');
                    }
                  }}
                >
                  <span className="news-list-copy">
                    <span className="news-category-badge">{item.category}</span>
                    <span className="news-list-title">{item.title}</span>
                  </span>
                  <span className="news-item-date">{item.date}</span>
                </button>
              ))}
            </div>
          )}

          <nav className="news-pagination" aria-label="페이지 선택">
            <button type="button" aria-label="이전 페이지" disabled>
              <img src={lessThanIcon} alt="" />
            </button>
            <span aria-current="page">1</span>
            <button type="button" aria-label="다음 페이지" disabled>
              <img src={greaterThanIcon} alt="" />
            </button>
          </nav>
        </section>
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
