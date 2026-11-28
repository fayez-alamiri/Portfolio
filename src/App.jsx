import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import ScrollToTopButton from './components/ScrollToTopButton';
import SkillsSection from './components/SkillsSection';
import { AppProvider } from './context/AppContext';

/**
 * Root portfolio layout wrapped in AppProvider for theme & bilingual RTL/LTR support.
 */
export default function App() {
  return (
    <AppProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </AppProvider>
  );
}
