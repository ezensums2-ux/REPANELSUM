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
import { ProjectKvSection } from './components/ProjectKvSection';
import {
  ProjectArchiveSection,
  ProjectCaseDetailSection,
} from './components/ProjectArchiveSection';
import { ProjectProductCardsSection } from './components/ProjectProductCardsSection';
import { ProjectInquiryBannerSection } from './components/ProjectInquiryBannerSection';
import { PROJECT_CASES } from './components/projectCaseData';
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

const getProjectCaseId = (hash: string): string | null => {
  const caseId = hash.startsWith('#project-case-')
    ? hash.slice('#project-case-'.length)
    : '';
  return PROJECT_CASES.some((projectCase) => projectCase.id === caseId)
    ? caseId
    : null;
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
    window.location.hash === '#sustainability' ||
      window.location.hash === '#sustainability-values',
  );
  const [isCustomStudioPage, setIsCustomStudioPage] = useState(
    window.location.hash === '#custom-studio',
  );
  const [isProjectPage, setIsProjectPage] = useState(
    window.location.hash === '#project' ||
      window.location.hash === '#project-archive',
  );
  const [projectCaseId, setProjectCaseId] = useState<string | null>(() =>
    getProjectCaseId(window.location.hash),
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
      setIsSustainabilityPage(
        window.location.hash === '#sustainability' ||
          window.location.hash === '#sustainability-values',
      );
      setIsCustomStudioPage(window.location.hash === '#custom-studio');
      setIsProjectPage(
        window.location.hash === '#project' ||
          window.location.hash === '#project-archive',
      );
      setProjectCaseId(getProjectCaseId(window.location.hash));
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

  useEffect(() => {
    if (!isSustainabilityPage) return;

    if (window.location.hash === '#sustainability-values') {
      window.requestAnimationFrame(() => {
        document
          .getElementById('sustainability-values')
          ?.scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isSustainabilityPage]);

  useEffect(() => {
    if (!isProjectPage) return;

    if (window.location.hash === '#project-archive') {
      window.requestAnimationFrame(() => {
        document
          .getElementById('project-archive')
          ?.scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isProjectPage]);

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
    if (
      window.location.hash === '#sustainability' ||
      window.location.hash === '#sustainability-values'
    ) {
      if (window.location.hash !== '#sustainability-values') {
        window.location.hash = 'sustainability-values';
      }
      document
        .getElementById('sustainability-values')
        ?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    window.location.hash = 'sustainability-values';
  };

  const navigateToCustomStudio = () => {
    if (window.location.hash === '#custom-studio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.location.hash = 'custom-studio';
  };

  const navigateToProject = () => {
    if (
      window.location.hash === '#project' ||
      window.location.hash === '#project-archive'
    ) {
      if (window.location.hash !== '#project') {
        window.location.hash = 'project';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.location.hash = 'project';
  };

  const navigateToProjectArchive = () => {
    if (
      window.location.hash === '#project' ||
      window.location.hash === '#project-archive'
    ) {
      if (window.location.hash !== '#project-archive') {
        window.location.hash = 'project-archive';
      }
      document
        .getElementById('project-archive')
        ?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    window.location.hash = 'project-archive';
  };

  const navigateToProjectCase = (caseId: string) => {
    window.location.hash = `project-case-${caseId}`;
  };

  const navigateToNewsList = () => {
    if (
      window.location.hash === '#news' ||
      window.location.hash === '#news-list'
    ) {
      if (window.location.hash !== '#news-list') {
        window.location.hash = 'news-list';
      }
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
        onNewsListNavigate={navigateToNewsList}
        onProjectNavigate={navigateToProject}
        onProjectArchiveNavigate={navigateToProjectArchive}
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

  if (projectCaseId) {
    return (
      <ProjectCaseDetailSection
        caseId={projectCaseId}
        onBackToProject={navigateToProjectArchive}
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
            onNewsListNavigate={navigateToNewsList}
            onProjectNavigate={navigateToProject}
            onProjectArchiveNavigate={navigateToProjectArchive}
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
            onNewsListNavigate={navigateToNewsList}
            onProjectNavigate={navigateToProject}
            onProjectArchiveNavigate={navigateToProjectArchive}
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

  if (isProjectPage) {
    return (
      <>
        <main id="main-content">
          <ProjectKvSection
            onCompanyNavigate={navigateToCompany}
            onHomeNavigate={navigateToHome}
            onBrandIntroNavigate={navigateToBrandIntro}
            onBusinessNavigate={navigateToBusiness}
            onBusinessIntroNavigate={navigateToBusinessIntro}
            onSustainabilityNavigate={navigateToSustainability}
            onCustomStudioNavigate={navigateToCustomStudio}
            onNewsListNavigate={navigateToNewsList}
            onProjectNavigate={navigateToProject}
            onProjectArchiveNavigate={navigateToProjectArchive}
          />
          <ProjectArchiveSection onCaseNavigate={navigateToProjectCase} />
          <ProjectProductCardsSection />
          <ProjectInquiryBannerSection />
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
        onNewsListNavigate={navigateToNewsList}
        onProjectNavigate={navigateToProject}
        onProjectArchiveNavigate={navigateToProjectArchive}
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
          onNewsListNavigate={navigateToNewsList}
          onProjectNavigate={navigateToProject}
          onProjectArchiveNavigate={navigateToProjectArchive}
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
