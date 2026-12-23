import { useEffect, useState } from 'react';
import { KvSection } from './components/KvSection';
import { CompanyKvSection } from './components/CompanyKvSection';
import {
  NewsKvSection,
  type NewsCategory,
} from './components/NewsKvSection';
import {
  NewsArticleSection,
  type NewsArticleId,
} from './components/NewsArticleSection';
import { BrandValueSection } from './components/BrandValueSection';
import { BrandStorySection } from './components/BrandStorySection';
import { SustainabilityStatsSection } from './components/SustainabilityStatsSection';
import { BusinessSolutionSection } from './components/BusinessSolutionSection';
import { BusinessKvSection } from './components/BusinessKvSection';
import { BusinessMaterialsSection } from './components/BusinessMaterialsSection';
import { BusinessProcessSection } from './components/BusinessProcessSection';
import { BusinessArchiveSection } from './components/BusinessArchiveSection';
import { BusinessBannerSection } from './components/BusinessBannerSection';
import { SustainabilityKvSection } from './components/SustainabilityKvSection';
import { SustainabilityValuesSection } from './components/SustainabilityValuesSection';
import { SustainabilityPracticeSection } from './components/SustainabilityPracticeSection';
import { SustainabilityCycleSection } from './components/SustainabilityCycleSection';
import { SustainabilityRepairSection } from './components/SustainabilityRepairSection';
import { SustainabilityReportSection } from './components/SustainabilityReportSection';
import { SustainabilityClosingSection } from './components/SustainabilityClosingSection';
import { BagMarqueeSection } from './components/BagMarqueeSection';
import { CustomStudioSection } from './components/CustomStudioSection';
import { Footer } from './components/Footer';

const getNewsArticleId = (hash: string): NewsArticleId | null => {
  if (hash === '#news-project') return 'studio-y-capsule';
  if (hash === '#news-project-strap-test') return 'strap-test';
  if (hash === '#news-collection-casual') return 'casual-collection';
  if (hash === '#news-press-forum') return 'press-forum';
  if (hash === '#news-notice-year-end') return 'notice-year-end';
  return null;
};

export function App() {
  const [isCompanyPage, setIsCompanyPage] = useState(
    window.location.hash === '#company' ||
      window.location.hash === '#company-story',
  );
  const [isNewsPage, setIsNewsPage] = useState(
    window.location.hash === '#news' ||
      window.location.hash === '#news-list',
  );
  const [isBusinessPage, setIsBusinessPage] = useState(
    window.location.hash === '#business' ||
      window.location.hash === '#business-intro',
  );
  const [isSustainabilityPage, setIsSustainabilityPage] = useState(
    window.location.hash === '#sustainability',
  );
  const [isCustomStudioPage, setIsCustomStudioPage] = useState(
    window.location.hash === '#custom-studio',
  );
  const [newsCategory, setNewsCategory] = useState<NewsCategory>('ALL');
  const [newsArticleId, setNewsArticleId] = useState<NewsArticleId | null>(
    () => getNewsArticleId(window.location.hash),
  );

  useEffect(() => {
    const handleHashChange = () => {
      setIsNewsPage(
        window.location.hash === '#news' ||
          window.location.hash === '#news-list',
      );
      setIsBusinessPage(
        window.location.hash === '#business' ||
          window.location.hash === '#business-intro',
      );
      setIsSustainabilityPage(window.location.hash === '#sustainability');
      setIsCustomStudioPage(window.location.hash === '#custom-studio');
      setNewsArticleId(getNewsArticleId(window.location.hash));
      setIsCompanyPage(
        window.location.hash === '#company' ||
          window.location.hash === '#company-story',
      );
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!isBusinessPage) return;

    if (window.location.hash === '#business-intro') {
      window.requestAnimationFrame(() => {
        document
          .getElementById('business-materials-section')
          ?.scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isBusinessPage]);

  useEffect(() => {
    if (isCustomStudioPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isCustomStudioPage]);

  const navigateToCompany = () => {
    if (window.location.hash === '#company') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.location.hash = 'company';
  };

  const navigateToNews = () => {
    setNewsCategory('ALL');

    if (window.location.hash === '#news') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.location.hash = 'news';
  };

  const navigateToBusiness = () => {
    if (
      window.location.hash === '#business' ||
      window.location.hash === '#business-intro'
    ) {
      if (window.location.hash !== '#business') {
        window.location.hash = 'business';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.location.hash = 'business';
  };

  const navigateToBusinessIntro = () => {
    if (
      window.location.hash === '#business' ||
      window.location.hash === '#business-intro'
    ) {
      document
        .getElementById('business-materials-section')
        ?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    window.location.hash = 'business-intro';
  };

  const navigateToSustainability = () => {
    if (window.location.hash === '#sustainability') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.location.hash = 'sustainability';
  };

  const navigateToCustomStudio = () => {
    if (window.location.hash === '#custom-studio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.location.hash = 'custom-studio';
  };

  const navigateToNewsList = () => {
    if (window.location.hash === '#news-list') {
      document.getElementById('news-list')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    window.location.hash = 'news-list';
  };

  const navigateToNewsArticle = (articleId: NewsArticleId) => {
    const articleHashes: Record<NewsArticleId, string> = {
      'studio-y-capsule': 'news-project',
      'strap-test': 'news-project-strap-test',
      'casual-collection': 'news-collection-casual',
      'press-forum': 'news-press-forum',
      'notice-year-end': 'news-notice-year-end',
    };
    window.location.hash = articleHashes[articleId];
  };

  const navigateToHome = () => {
    if (window.location.hash) window.location.hash = '';
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const navigateToBrandIntro = () => {
    if (window.location.hash === '#company-story') {
      document
        .getElementById('section-company-story')
        ?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    window.location.hash = 'company-story';
  };

  if (isCompanyPage) {
    return (
      <CompanyKvSection
        onCompanyNavigate={navigateToCompany}
        onHomeNavigate={navigateToHome}
        onBrandIntroNavigate={navigateToBrandIntro}
        onBusinessNavigate={navigateToBusiness}
        onBusinessIntroNavigate={navigateToBusinessIntro}
        onSustainabilityNavigate={navigateToSustainability}
        onCustomStudioNavigate={navigateToCustomStudio}
        onNewsNavigate={navigateToNews}
      />
    );
  }

  if (newsArticleId) {
    return (
      <NewsArticleSection
        articleId={newsArticleId}
        onNewsListNavigate={navigateToNewsList}
        onNewsNavigate={navigateToNews}
        onArticleNavigate={navigateToNewsArticle}
      />
    );
  }

  if (isBusinessPage) {
    return (
      <>
        <main id="main-content">
          <BusinessKvSection
            onCompanyNavigate={navigateToCompany}
            onHomeNavigate={navigateToHome}
            onBrandIntroNavigate={navigateToBrandIntro}
            onBusinessNavigate={navigateToBusiness}
            onBusinessIntroNavigate={navigateToBusinessIntro}
            onSustainabilityNavigate={navigateToSustainability}
            onCustomStudioNavigate={navigateToCustomStudio}
            onNewsNavigate={navigateToNews}
            title="도로 위의 소재를 일상의 가치로."
            description="이동수단에서 시작된 소재의 여정을 새로운 디자인과 기술로 이어갑니다."
            ariaLabel="사업 소개"
          />
          <BusinessMaterialsSection />
          <BusinessProcessSection />
          <BusinessArchiveSection />
          <BusinessBannerSection />
        </main>
        <Footer onNewsNavigate={navigateToNews} />
      </>
    );
  }

  if (isSustainabilityPage) {
    return (
      <>
        <main id="main-content">
          <SustainabilityKvSection
            onCompanyNavigate={navigateToCompany}
            onHomeNavigate={navigateToHome}
            onBrandIntroNavigate={navigateToBrandIntro}
            onBusinessNavigate={navigateToBusiness}
            onBusinessIntroNavigate={navigateToBusinessIntro}
            onSustainabilityNavigate={navigateToSustainability}
            onCustomStudioNavigate={navigateToCustomStudio}
            onNewsNavigate={navigateToNews}
          />
          <SustainabilityValuesSection />
          <SustainabilityCycleSection />
          <SustainabilityPracticeSection />
          <SustainabilityRepairSection />
          <SustainabilityReportSection />
          <SustainabilityClosingSection />
        </main>
        <Footer onNewsNavigate={navigateToNews} />
      </>
    );
  }

  if (isCustomStudioPage) {
    return (
      <>
        <main id="main-content">
          <CustomStudioSection onCustomStudioNavigate={navigateToCustomStudio} />
        </main>
        <Footer onNewsNavigate={navigateToNews} />
      </>
    );
  }

  if (isNewsPage) {
    return (
      <NewsKvSection
        onCompanyNavigate={navigateToCompany}
        onHomeNavigate={navigateToHome}
        onBrandIntroNavigate={navigateToBrandIntro}
        onBusinessNavigate={navigateToBusiness}
        onBusinessIntroNavigate={navigateToBusinessIntro}
        onSustainabilityNavigate={navigateToSustainability}
        onCustomStudioNavigate={navigateToCustomStudio}
        onNewsNavigate={navigateToNews}
        onProjectArticleNavigate={navigateToNewsArticle}
        selectedCategory={newsCategory}
        onCategoryChange={setNewsCategory}
      />
    );
  }

  return (
    <>
      <main id="main-content">
        <KvSection
          onCompanyNavigate={navigateToCompany}
          onHomeNavigate={navigateToHome}
          onBrandIntroNavigate={navigateToBrandIntro}
          onBusinessNavigate={navigateToBusiness}
          onBusinessIntroNavigate={navigateToBusinessIntro}
          onSustainabilityNavigate={navigateToSustainability}
          onCustomStudioNavigate={navigateToCustomStudio}
          onNewsNavigate={navigateToNews}
        />
        <BrandValueSection />
        <BrandStorySection onBrandIntroNavigate={navigateToBrandIntro} />
        <SustainabilityStatsSection />
        <BusinessSolutionSection onBusinessNavigate={navigateToBusiness} />
        <BagMarqueeSection />
        <CustomStudioSection onCustomStudioNavigate={navigateToCustomStudio} />
      </main>
      <Footer onNewsNavigate={navigateToNews} />
    </>
  );
}

export default App;
