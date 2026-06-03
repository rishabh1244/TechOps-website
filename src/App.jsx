import './index.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import WarehouseAdvantage from './components/WarehouseAdvantage/WarehouseAdvantage';
import StatsBar from './components/StatsBar/StatsBar';
import Features from './components/Features/Features';
import CaseStudy from './components/CaseStudy/CaseStudy';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <WarehouseAdvantage />
      <StatsBar />
      <Features />
      <CaseStudy />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
