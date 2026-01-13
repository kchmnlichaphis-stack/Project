import React, { useState, useEffect } from 'react';
import RouteSearch from './components/RouteSearch';
import MapContainer from './components/MapContainer';
import RouteDetail from './components/RouteDetail';
import LanguageSwitcher from './components/LanguageSwitcher';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { translations } from './utils/translations';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

function AppContent() {
  const [routes, setRoutes] = useState([]);
  const [stops, setStops] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [user, setUser] = useState(null);
  const { t } = useLanguage();

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  useEffect(() => {
    fetch(`${API_URL}/api/routes/stops`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setStops(data.data);
      })
      .catch(err => console.error("Failed to load stops", err));
  }, []);

  const handleSearch = async (from, to) => {
    try {
      const response = await fetch(`${API_URL}/api/routes/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
      const data = await response.json();
      if (data.success) {
        setRoutes(data.data);
        setSelectedRoute(null);
      } else {
        alert(t('error_search', translations));
      }
    } catch (error) {
      console.error('Error fetching routes:', error);
      alert(t('error_connection', translations));
    }
  };

  const handleSelectRoute = async (route) => {
    try {
      const response = await fetch(`${API_URL}/api/routes/${route.route_id}`);
      const data = await response.json();
      if (data.success) {
        setSelectedRoute(data.data);
      }
    } catch (error) {
      console.error('Error fetching route details:', error);
      setSelectedRoute(route);
    }
  };

  return (
    <div className="App">
      <header className="main-header glass" style={{
        position: 'sticky',
        top: 0,
        zIndex: 500,
        padding: '10px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: 'var(--shadow)'
      }}>
        <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
          🚐 Songthaew Smart
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <LanguageSwitcher />
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {user?.email?.includes('admin') && (
                <button
                  onClick={() => setShowAdmin(!showAdmin)}
                  style={{
                    padding: '8px 15px',
                    background: 'var(--accent-color)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 'bold'
                  }}
                >
                  {showAdmin ? 'Exit Dashboard' : 'Dashboard'}
                </button>
              )}
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>👤 {user.name}</span>
              <button
                onClick={() => setUser(null)}
                style={{
                  padding: '8px 15px',
                  background: '#f8d7da',
                  color: '#721c24',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '0.85rem'
                }}
              >
                {t('logout', translations)}
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              style={{
                padding: '10px 25px',
                background: 'var(--primary-color)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
              className="login-nav-btn"
            >
              {t('login', translations)}
            </button>
          )}
        </div>
      </header>

      {showAdmin ? (
        <AdminDashboard />
      ) : (
        <>
          <section className="hero" style={{
            height: '450px',
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url("/assets/songthaew_hero.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white',
            textAlign: 'center',
            padding: '0 20px',
            marginBottom: '40px'
          }}>
            <h1 className="fade-in" style={{ fontSize: '3.5rem', marginBottom: '10px', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              {t('title', translations)}
            </h1>
            <p className="fade-in" style={{ fontSize: '1.4rem', maxWidth: '700px', fontWeight: '300' }}>
              {t('subtitle', translations)}
            </p>
          </section>

          <main style={{ padding: '0 40px 40px' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
              <RouteSearch onSearch={handleSearch} stops={stops} />
              <MapContainer routes={routes} onSelect={handleSelectRoute} />
            </div>
          </main>
        </>
      )}

      {selectedRoute && (
        <RouteDetail
          route={selectedRoute}
          onClose={() => setSelectedRoute(null)}
        />
      )}

      {showLogin && (
        <Login
          onLogin={(userData) => { setUser(userData); setShowLogin(false); }}
          onClose={() => setShowLogin(false)}
        />
      )}

      <footer style={{
        textAlign: 'center',
        padding: '40px',
        borderTop: '1px solid #ddd',
        color: 'var(--text-secondary)',
        fontSize: '0.9rem'
      }}>
        <p>© 2026 Songthaew Smart Route. Explore the local way.</p>
      </footer>
    </div>
  );
}

export default App;
