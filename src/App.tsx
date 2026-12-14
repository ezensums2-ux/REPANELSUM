import { KvSection } from './components/KvSection';
import { BrandValueSection } from './components/BrandValueSection';
import { BrandStorySection } from './components/BrandStorySection';
import { SustainabilityStatsSection } from './components/SustainabilityStatsSection';
import { BusinessSolutionSection } from './components/BusinessSolutionSection';
import { BagMarqueeSection } from './components/BagMarqueeSection';
import { CustomStudioSection } from './components/CustomStudioSection';

export function App() {
  return (
    <main id="main-content">
      <KvSection />
      <BrandValueSection />
      <BrandStorySection />
      <SustainabilityStatsSection />
      <BusinessSolutionSection />
      <BagMarqueeSection />
      <CustomStudioSection />
    </main>
  );
}

export default App;
