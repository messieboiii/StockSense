import { NavLink } from 'react-router-dom';
import logo from '../assets/StockSense_logo.png';

const Header = () => {
  return (
    <header className="app-header">
      <NavLink to="/" className="brand">
        <img src={logo} alt="StockSense logo" className="brand-logo" />
        <span className="brand-name">StockSense</span>
      </NavLink>
      <nav className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/report"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Report
        </NavLink>
        <NavLink
          to="/watchlist"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Watchlist
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
