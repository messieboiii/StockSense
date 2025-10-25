import reportVisual from '../assets/ReportPage.png';

const Report = () => {
  return (
    <div className="page report-page">
      <div
        className="page-visual"
        role="img"
        aria-label="Full report preview"
        style={{ backgroundImage: `url(${reportVisual})` }}
      />
      <div className="page-card">
        <h2>Full Report coming soon.</h2>
        <p>
          Detailed fundamentals, technical breakdowns, and momentum indicators
          will live here. Stay tuned for portfolio-grade reports powered by the
          latest market intel.
        </p>
      </div>
    </div>
  );
};

export default Report;
