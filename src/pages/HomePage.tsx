import Header from '../components/Header';
import Hero from '../components/Hero';
import SearchSection from '../components/SearchSection';
import StatsSection from '../components/StatsSection';
import DepartmentsSection from '../components/DepartmentsSection';
import VillagesSection from '../components/VillagesSection';
import ExperiencesSection from '../components/ExperiencesSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <SearchSection />
        <StatsSection />
        <DepartmentsSection />
        <VillagesSection />
        <ExperiencesSection />
      </main>
      <Footer />
    </div>
  );
}
