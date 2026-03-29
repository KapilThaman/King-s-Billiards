import React, { useContext, useState } from 'react';
import { Outlet, Navigate, useNavigate, Link, useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { LogOut, LayoutDashboard, Clock, Menu } from 'lucide-react';
import './DashboardLayout.css';

export default function DashboardLayout() {
  const { isAuthenticated, logout } = useContext(AppContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      {isMobileMenuOpen && <div className="mobile-overlay" onClick={closeMobileMenu}></div>}
      <aside className={`sidebar glass-panel ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="logo-area">
          <div className="logo-icon pool-ball">8</div>
          <h2>King's Billiards</h2>
        </div>
        <nav className="nav-menu">
          <Link to="/dashboard" onClick={closeMobileMenu} className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/history" onClick={closeMobileMenu} className={`nav-item ${location.pathname === '/history' ? 'active' : ''}`}>
            <Clock size={20} />
            <span>Session History</span>
          </Link>
        </nav>
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </aside>
      
      <main className="main-content">
        <header className="topbar glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <h1 className="page-title">Reception Dashboard</h1>
          </div>
          <div className="user-profile">
            <div className="avatar">KB</div>
            <div className="user-info">
              <span className="user-name">Admin Staff</span>
              <span className="user-role">Front Desk</span>
            </div>
          </div>
        </header>
        
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
