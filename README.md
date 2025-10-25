# StockSense – Personal AI Stock Advisor MVP

StockSense is a full-stack MVP that blends market data with AI-generated insights to deliver quick buy/hold/sell signals for any stock or fund ticker. The goal is to provide an intuitive, fast interface for everyday investors to get directional guidance and rationale within seconds.

## Tech Stack
- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Node.js, Express, Axios, OpenAI SDK
- **Styling:** Custom dark theme CSS

## Project Structure
```
root/
├── backend/
│   ├── routes/
│   │   └── stocks.js
│   ├── services/
│   │   ├── aiService.js
│   │   └── stockService.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── StockSense_logo.png
│   │   ├── ReportPage.png
│   │   ├── Watchlistpage.png
│   │   └── homepage.png
│   ├── src/
│   │   ├── assets/
│   │   │   ├── StockSense_logo.png
│   │   │   ├── ReportPage.png
│   │   │   ├── Watchlistpage.png
│   │   │   └── homepage.png
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── ResultCard.jsx
│   │   │   └── StockForm.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Report.jsx
│   │   │   └── Watchlist.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   └── package.json
├── .gitignore
└── README.md
```

## Environment Variables
Copy the sample `.env` files in both `backend/` and `frontend/` and replace the placeholders:

```
ALPHA_VANTAGE_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
VITE_API_URL=http://localhost:5000
```

## Getting Started
1. **Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   The Express server runs on **http://localhost:5000** and exposes `GET /api/analyse/:ticker`.

2. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Vite serves the React app on **http://localhost:5173**. The configured proxy forwards `/api` requests to the backend.

## Features
- **Ticker analysis form** that calls the backend endpoint and renders core valuation/technical metrics.
- **AI recommendation service** via OpenAI with graceful fallbacks when API keys are absent.
- **Responsive dark UI** with reusable components, hero section, and placeholder report/watchlist pages.
- **Static assets** (logo and mockups) available in both `public/` and `src/assets/` as required.

## Future Enhancements
- [ ] Persist a personalised watchlist using `localStorage`.
- [ ] Generate sentiment summaries from the latest news headlines.
- [ ] Add deploy scripts (Vercel/Netlify) for one-click hosting.

## Scripts
- **Backend:** `npm run dev` (development with nodemon), `npm start` (production)
- **Frontend:** `npm run dev`, `npm run build`, `npm run preview`

## Notes
- If API keys are absent, both services return mock data/recommendations so the UI remains functional.
- A lightweight `/health` endpoint is available on the backend for uptime checks.
