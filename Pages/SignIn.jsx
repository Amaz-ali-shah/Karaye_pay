// src/Pages/SignIn.jsx
import React, { useState, useEffect } from 'react';
import { useSignIn, useAuth } from '@clerk/clerk-react'; // Added useAuth
import { useNavigate, Link } from 'react-router-dom';
import "../Styles/SignIn.css";

const SignInPage = () => {
  const { isLoaded, signIn, setActive } = useSignIn();
  const { isSignedIn } = useAuth(); // Check if user is already logged in
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // --- FIX 1: AUTO-REDIRECT IF ALREADY LOGGED IN ---
  useEffect(() => {
    if (isSignedIn) {
      navigate('/dashboard');
    }
  }, [isSignedIn, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isLoaded) return;

    setLoading(true);
    setError('');

    try {
      const result = await signIn.create({
        identifier: username,
        password,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Login Error:", err);
      
      // --- FIX 2: HANDLE "SESSION ALREADY EXISTS" AS SUCCESS ---
      const isAlreadySignedIn = err.errors?.[0]?.code === "session_exists" || 
                                err.message?.includes("already signed in") ||
                                err.message?.includes("already exists");

      if (isAlreadySignedIn) {
        console.log("User already has a session. Redirecting...");
        navigate("/dashboard");
      } else {
        setError(err.errors?.[0]?.message || "Invalid username or password");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-page">
      <div className="background"></div>
      
      <div className="signin-card">
        <div className="logo-section">
          <div className="moto-icon">🏍️</div>
          <h1 className="logo-text">KARAYE-PAY</h1>
          <p className="tagline">Welcome Back!</p>
        </div>

        <form onSubmit={handleSubmit} className="signin-form">
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="login-submit-btn" disabled={loading}>
            {loading ? "Verifying..." : "Login"}
          </button>
        </form>

        <p className="redirect-text">
          Don't have an account? <Link to="/sign-up">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;