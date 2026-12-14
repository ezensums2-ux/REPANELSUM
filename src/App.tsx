import { useEffect, useState } from 'react';
import { KvSection } from './components/KvSection';
import { CompanyKvSection } from './components/CompanyKvSection';
import { BrandValueSection } from './components/BrandValueSection';
import { BrandStorySection } from './components/BrandStorySection';
import { SustainabilityStatsSection } from './components/SustainabilityStatsSection';
import { BusinessSolutionSection } from './components/BusinessSolutionSection';
import { BagMarqueeSection } from './components/BagMarqueeSection';
import { CustomStudioSection } from './components/CustomStudioSection';
import { Footer } from './components/Footer';

export function App() {
  const [isCompanyPage, setIsCompanyPage] = useState(
    window.location.hash === '#company',
  );

  useEffect(() => {
    const handleHashChange = () => {
      setIsCompanyPage(window.location.hash === '#company');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToCompany = () => {
    window.location.hash = 'company';
  };

  if (isCompanyPage) {
    return <CompanyKvSection />;
  }

  return (
    <>
      <main id="main-content">
        <KvSection onCompanyNavigate={navigateToCompany} />
        <BrandValueSection />
        <BrandStorySection />
        <SustainabilityStatsSection />
        <BusinessSolutionSection />
        <BagMarqueeSection />
        <CustomStudioSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
