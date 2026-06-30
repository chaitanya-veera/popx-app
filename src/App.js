// App.js
// The ROOT of the React app.
// Sets up React Router so clicking buttons navigates between screens.
//
// HOW ROUTING WORKS:
//   BrowserRouter  → Enables URL-based navigation (e.g., /login, /register)
//   Routes         → The container that holds all Route definitions
//   Route          → Maps a URL path to a component (page)
//   navigate()     → Used inside pages to programmatically switch screens

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import all page components
import WelcomePage from './pages/WelcomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/AccountPage';

// Import global styles (applies to the whole app)
import './styles/global.css';

function App() {
  return (
    /*
      .app-wrapper:    Centers the mobile frame on the desktop page (see global.css)
      .mobile-frame:   The 375px wide "phone" container
    */
    <div className="app-wrapper">
      <div className="mobile-frame">
        <BrowserRouter>
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Routes>
              <Route path="/" element={<WelcomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
