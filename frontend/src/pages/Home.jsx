import { useState } from 'react';
import StockForm from '../components/StockForm';
import ResultCard from '../components/ResultCard';
import logo from '../assets/StockSense_logo.png';
import homepageVisual from '../assets/homepage.png';

const Home = () => {
  const [analysis, setAnalysis] = useState(null);

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-copy">
          <img src={logo} alt="StockSense logo" className="hero-logo" />
          <h1>Smart signals for smarter investors.</h1>
          <p>
            StockSense analyses market data and sentiment to surface
            high-conviction insights in seconds.
          </p>
        </div>
        <img
          src={homepageVisual}
          alt="StockSense landing mockup"
          className="hero-visual"
        />
      </section>

      <section className="analysis-section">
        <StockForm onResult={setAnalysis} />
        <ResultCard result={analysis} />
      </section>
    </div>
  );
};

export default Home;
