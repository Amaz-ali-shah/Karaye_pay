import React from 'react';
import { Link } from 'react-router-dom';
import "../Styles/Landing.css";

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Background */}
      <div className="background"></div>
      
      {/* Main Content */}
      <div className="main-content">
        
        {/* Logo with moto icon */}
        <div className="logo-section">
          <div className="moto-icon">🏍️</div>
          <h1 className="logo-text">KARAYE-PAY</h1>
          <p className="tagline">Your Ride, Your Way</p>
        </div>

        {/* Login & Signup Buttons */}
        <div className="buttons-section">
          <Link to="/sign-in" className="login-btn">
            Login
          </Link>
          <Link to="/sign-up" className="signup-btn">
            Sign Up
          </Link>
        </div>

        {/* Description */}
        <p className="description">
          Book bikes instantly. Verified providers. Secure payments.
        </p>

        {/* Info Boxes (NOT buttons) */}
        <div className="info-boxes">
          <div className="info-box">
            <span className="info-text">Become a Provider</span>
          </div>
          <div className="info-box">
            <span className="info-text">Book a Ride</span>
          </div>
        </div>

        {/* Features */}
        <div className="features">
          <div className="feature">
            <div className="feature-icon">📍</div>
            <h3>Easy Booking</h3>
            <p>Enter start & end points, choose your provider</p>
          </div>

          <div className="feature">
            <div className="feature-icon">🔐</div>
            <h3>OTP Verified</h3>
            <p>Secure signup with mobile verification</p>
          </div>

          <div className="feature">
            <div className="feature-icon">💳</div>
            <h3>Secure Payments</h3>
            <p>Transparent pricing & safe transactions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;