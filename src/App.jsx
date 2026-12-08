import SiteChrome from './components/SiteChrome.jsx';
import HeroSection from './sections/HeroSection.jsx';
import ServicesSection from './sections/ServicesSection.jsx';
import PartnersSection from './sections/PartnersSection.jsx';
import AboutSection from './sections/AboutSection.jsx';
import './styles/global.css';

export default function App() {
  return (
    <SiteChrome>
      <main>
        <HeroSection />
        <ServicesSection />
        <PartnersSection />
        <AboutSection />
      </main>
    </SiteChrome>
  );
}
