import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function getAIRecommendation(data) {
  const prompt = `
  You are a financial analysis assistant.
  Analyse the following stock data and return one of: Buy, Hold, or Sell.
  Include a confidence percentage and a 2-sentence rationale.
  Stock Data:
  Name: ${data.name}
  Price: ${data.price}
  P/E Ratio: ${data.peRatio}
  RSI: ${data.rsi}
  50-Day Moving Avg: ${data.movingAvg50}
  `;

  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        { role: 'system', content: 'You are a financial analyst assistant.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 150,
    });

    const text = completion.choices[0].message.content;
    const verdictMatch = text.match(/Buy|Hold|Sell/i);
    const verdict = verdictMatch ? verdictMatch[0] : 'Hold';
    return {
      verdict,
      confidence: 'Based on analysis',
      rationale: text,
    };
  } catch (error) {
    console.error('Error calling OpenAI:', error.message);
    return { verdict: 'Hold', confidence: 'N/A', rationale: 'AI unavailable.' };
  }
}
