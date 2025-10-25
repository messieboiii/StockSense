export async function getAIRecommendation(data) {
  console.log('Generating mock AI recommendation...');
  // Randomly pick Buy / Hold / Sell
  const verdicts = ['Buy', 'Hold', 'Sell'];
  const verdict = verdicts[Math.floor(Math.random() * verdicts.length)];
  const rationaleMap = {
    Buy: 'Indicators suggest strong growth potential and positive momentum.',
    Hold: 'Market shows mixed signals — waiting for clearer direction.',
    Sell: 'Technical indicators show weakness and overvaluation risk.',
  };
  return {
    verdict,
    confidence: `${70 + Math.floor(Math.random() * 20)}%`,
    rationale: rationaleMap[verdict],
  };
}
