// RegisterPage.jsx
// Screen 3: Create a new PopX account.
// Demonstrates: multiple controlled inputs, radio buttons, required fields.

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RegisterPage.css';

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  // Validation rules
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const phoneValid = /^[0-9]{10}$/.test(formData.phoneNumber);
  const passwordValid =
    formData.password.length >= 6 &&
    /[A-Z]/.test(formData.password) &&
    /[a-z]/.test(formData.password) &&
    /[0-9]/.test(formData.password) &&
    /[^A-Za-z0-9]/.test(formData.password);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isFormValid =
    formData.fullName.trim() &&
    phoneValid &&
    emailValid &&
    passwordValid &&
    formData.isAgency !== '';

  const handleSubmit = () => {
    if (!isFormValid) return;
    // Save user info to localStorage so AccountPage can display it
    localStorage.setItem('userName', formData.fullName);
    localStorage.setItem('userEmail', formData.email);
    navigate('/account');
  };

  return (
    <div className="register-page">
      {/* Page header */}
      <div className="register-header">
        <h1 className="register-title">
          Create your<br />PopX account
        </h1>
      </div>

      <div className="register-form">
        {/* Full Name — required */}
        <div className="form-group">
          <label htmlFor="fullName">Full Name*</label>
          <input
            id="fullName"
            type="text"
            name="fullName"       /* name matches formData key */
            placeholder="Enter Your Name"
            value={formData.fullName}
            onChange={handleChange}
          />
        </div>

        {/* Phone Number — required */}
        <div className="form-group">
          <label htmlFor="phoneNumber">Phone number*</label>
          <input
            id="phoneNumber"
            type="tel"
            name="phoneNumber"
            placeholder="+91 00000 00000"
            value={formData.phoneNumber}
            onChange={handleChange}
            maxLength={10}
          />
          {formData.phoneNumber && !phoneValid && (
            <span className="field-error">Please enter 10 digits</span>
          )}
        </div>

        {/* Email — required */}
        <div className="form-group">
          <label htmlFor="email">Email address*</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
          />
          {formData.email && !emailValid && (
            <span className="field-error">Please enter a valid email (ex: abc@gmail.com)</span>
          )}
        </div>

        {/* Password — required */}
        <div className="form-group password-group">
          <label htmlFor="password">Password *</label>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Enter Your password"
            value={formData.password}
            onChange={handleChange}
          />
          <span
            className="password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            )}
          </span>
          {formData.password && !passwordValid && (
            <span className="field-error">
              Min 6 chars, must include uppercase, lowercase, number & special character
            </span>
          )}
        </div>

        {/* Company Name — optional (no asterisk) */}
        <div className="form-group">
          <label htmlFor="companyName">Company name</label>
          <input
            id="companyName"
            type="text"
            name="companyName"
            placeholder="Your company"
            value={formData.companyName}
            onChange={handleChange}
          />
        </div>

        {/* Agency radio button group */}
        <div className="agency-group">
          <p>Are you an Agency?*</p>
          <div className="radio-options">
            {['yes', 'no'].map((val) => (
              <label
                key={val}
                className="radio-label"
                onClick={() => setFormData((prev) => ({ ...prev, isAgency: val }))}
              >
                <span className={`custom-radio ${formData.isAgency === val ? 'selected' : ''}`}>
                  {formData.isAgency === val && <span className="radio-dot" />}
                </span>
                {val.charAt(0).toUpperCase() + val.slice(1)}
              </label>
            ))}
          </div>
        </div>

        {/* Submit button */}
        <button 
          className={`btn ${isFormValid ? 'btn-primary' : 'btn-disabled'}`}
          onClick={handleSubmit}
          disabled={!isFormValid}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default RegisterPage;
