import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Footer from './Footer';
import './Layout.css';

const Layout: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="app-wrapper">
      <header className={`app-header ${!isHome ? 'solid-bg' : ''}`}>
        <div className="container header-content">
          <Link to="/" className="logo text-gradient-neon">VELOCITY</Link>
          <nav className="main-nav">
            <Link to="/" className={`nav-link ${isHome ? 'active' : ''}`}>Home</Link>
            <Link to="/explore" className={`nav-link ${location.pathname.includes('/explore') ? 'active' : ''}`}>Explore Models</Link>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
