import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AuthPage from './pages/AuthPage';

function App() {
  const [view, setView] = useState('landing'); // landing, auth, dashboard
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && user) {
      setView('dashboard');
    }
  }, [user]);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setView('landing');
  };

  return (
    <div className="App selection:bg-teal-500/30">
      {view === 'landing' && (
        <LandingPage onStart={() => setView('auth')} onLogin={() => setView('auth')} />
      )}

      {view === 'auth' && (
        <AuthPage onAuthSuccess={handleAuthSuccess} onBack={() => setView('landing')} />
      )}

      {view === 'dashboard' && (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
