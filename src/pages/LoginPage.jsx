// LoginPage.jsx
// Screen 2: Sign in with email and password.
// Uses controlled inputs (useState) to track what the user types.

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();

  // Controlled state: these variables hold the current input values
  // WHY controlled inputs: React "owns" the value so you can read/validate it anytime
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Simple validation: both fields must be non-empty to enable the button
  const isFormValid = email.trim() !== '' && password.trim() !== '';

  // Handle form submission
  const handleLogin = () => {
    if (!isFormValid) return;
    // In a real app you'd call an API here.
    // For now, we navigate to the account page directly.
    navigate('/account');
  };

  return (
    <div className="login-page">
      {/* Page header */}
      <div className="login-header">
        <h1 className="login-title">
          Signin to your<br />PopX account
        </h1>
        <p className="login-subtitle">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit.
        </p>
      </div>

      {/* Login form — NOT a <form> tag to keep it simple; button onClick handles submit */}
      <div className="login-form">
        {/* Email field */}
        <div className="form-group">
          {/* Floating label sits on the input border — see global.css for positioning */}
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)} // Update state on every keystroke
          />
        </div>

        {/* Password field */}
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Login button — disabled style when form is empty */}
        <button
          className={`btn ${isFormValid ? 'btn-primary' : 'btn-disabled'}`}
          onClick={handleLogin}
          disabled={!isFormValid}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
