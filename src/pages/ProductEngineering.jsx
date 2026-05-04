import Navbar from '../components/common/Navbar.jsx';
import HeroSection from '../components/HeroSection.jsx';
import Clients from '../components/Clients.jsx';
import MetricsSection from '../components/MetricsSection.jsx';
import ServiceOfferings from '../components/ServiceOfferings.jsx';
import HowWeWork from '../components/HowWeWork.jsx';
import SuccessStories from '../components/SuccessStories.jsx';
import SoundFamiliar from '../components/SoundFamiliar.jsx';
import CTASection from '../components/CTASection.jsx';
import Footer from '../components/common/Footer.jsx';
import './ProductEngineering.css';

export default function ProductEngineering() {
  return (
    <div className="page-pe">
      <div className="page-pe__top">
        <Navbar />
        <div className="page-pe__hero-wrap">
          <HeroSection />
          <Clients />
        </div>
      </div>
      <MetricsSection />
      <ServiceOfferings />
      <HowWeWork />
      <SuccessStories />
      <SoundFamiliar />
      <CTASection />
      <Footer />
    </div>
  );
}
