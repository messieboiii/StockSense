import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Report from './pages/Report';
import Watchlist from './pages/Watchlist';

const App = () => {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/report" element={<Report />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route
            path="*"
            element={
              <div className="page not-found">
                <h2>Page not found</h2>
                <p>The page you are looking for does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
};

export default App;
