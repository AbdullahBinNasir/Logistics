import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import FeatureCards from './components/FeatureCards';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import HowToStart from './components/HowToStart';
import ContactForm from './components/ContactForm';
import Achievements from './components/Achievements';
import Testimonials from './components/Testimonials';
import FaqCta from './components/FaqCta';
import Footer from './components/Footer';
import GoTop from './components/GoTop';
import { useTemplateScripts } from './hooks/useTemplateScripts';

function App() {
  useTemplateScripts();

  return (
    <>
      <Preloader />
      <Header />
      <Hero />
      <FeatureCards />
      <About />
      <Services />
      <WhyChooseUs />
      <Pricing />
      <HowToStart />
      <ContactForm />
      <Achievements />
      <Testimonials />
      <FaqCta />
      <Footer />
      <GoTop />
    </>
  );
}

export default App;
