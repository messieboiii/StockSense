const verdictStyles = {
  buy: {
    label: '🟢 Buy',
    className: 'verdict-badge buy',
  },
  hold: {
    label: '🟡 Hold',
    className: 'verdict-badge hold',
  },
  sell: {
    label: '🔴 Sell',
    className: 'verdict-badge sell',
  },
};

const ResultCard = ({ result }) => {
  if (!result) {
    return null;
  }

  const verdictKey = result.verdict?.toLowerCase?.() || 'hold';
  const verdict = verdictStyles[verdictKey] ?? verdictStyles.hold;

  return (
    <section className="result-card">
      <header className="result-header">
        <div>
          <h2 className="result-title">{result.name || result.ticker}</h2>
          <p className="result-subtitle">{result.ticker?.toUpperCase()}</p>
        </div>
        <span className={verdict.className}>
          {verdict.label}
          <span className="confidence">{result.confidence}</span>
        </span>
      </header>

      <div className="result-metrics">
        <div className="metric">
          <span className="metric-label">Price</span>
          <span className="metric-value">{formatCurrency(result.price)}</span>
        </div>
        <div className="metric">
          <span className="metric-label">P/E Ratio</span>
          <span className="metric-value">{formatNumber(result.peRatio)}</span>
        </div>
        <div className="metric">
          <span className="metric-label">RSI</span>
          <span className="metric-value">{formatNumber(result.rsi)}</span>
        </div>
        <div className="metric">
          <span className="metric-label">50d Avg</span>
          <span className="metric-value">
            {formatCurrency(result.movingAvg50)}
          </span>
        </div>
      </div>

      <p className="result-rationale">{result.rationale}</p>
    </section>
  );
};

function formatCurrency(value, currency = 'USD') {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) {
    return '—';
  }

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numericValue);
  } catch {
    return `$${numericValue.toFixed(2)}`;
  }
}

function formatNumber(value) {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) {
    return '—';
  }

  if (Number.isInteger(numericValue)) {
    return numericValue.toString();
  }

  return numericValue.toFixed(2);
}

export default ResultCard;
