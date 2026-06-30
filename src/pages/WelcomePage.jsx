// WelcomePage.jsx
// Screen 1: The landing screen with "Create Account" and "Login" buttons.
// This is the first screen users see when they open the app.

import React from 'react';
import { useNavigate } from 'react-router-dom'; // For page navigation
import '../styles/WelcomePage.css';

function WelcomePage() {
  // useNavigate gives us a function to change pages programmatically
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      {/* Text content block — sits at the bottom of the screen per design */}
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to PopX</h1>
        <p className="welcome-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        {/* Action buttons */}
        <div className="welcome-actions">
          {/* Primary CTA: takes user to registration */}
          <button
            className="btn btn-primary"
            onClick={() => navigate('/register')}
          >
            Create Account
          </button>

          {/* Secondary CTA: takes user to login */}
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;
