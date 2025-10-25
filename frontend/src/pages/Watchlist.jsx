import watchlistVisual from '../assets/Watchlistpage.png';

const Watchlist = () => {
  return (
    <div className="page watchlist-page">
      <div
        className="page-visual"
        role="img"
        aria-label="Watchlist preview"
        style={{ backgroundImage: `url(${watchlistVisual})` }}
      />
      <div className="page-card">
        <h2>Saved stocks will appear here.</h2>
        <p>
          Track your favourite tickers, monitor price alerts, and sync insights
          across devices. Watchlist persistence via localStorage is planned as a
          future enhancement.
        </p>
      </div>
    </div>
  );
};

export default Watchlist;
