import { useState } from 'react';
import axios from 'axios';

const StockForm = ({ onResult }) => {
  const [ticker, setTicker] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!ticker.trim()) {
      setError('Enter a ticker symbol to analyse.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await axios.get(`/api/analyse/${ticker.trim()}`);
      onResult?.(response.data);
    } catch (err) {
      console.error(err);
      setError('Unable to fetch analysis right now. Please try again.');
      onResult?.(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="stock-form" onSubmit={handleSubmit}>
      <label htmlFor="ticker" className="form-label">
        Enter a stock or fund ticker
      </label>
      <div className="form-controls">
        <input
          id="ticker"
          name="ticker"
          autoComplete="off"
          placeholder="e.g. AAPL"
          value={ticker}
          onChange={(event) => setTicker(event.target.value.toUpperCase())}
          className="ticker-input"
        />
        <button type="submit" className="analyse-button" disabled={loading}>
          {loading ? 'Analysing...' : 'Analyse'}
        </button>
      </div>
      <p className="form-note">
        ⚡ Now using live data from Alpha Vantage + AI insights
      </p>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
};

export default StockForm;
