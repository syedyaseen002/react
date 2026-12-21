
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {

  // Navigation
  const navigate = useNavigate();

  // States
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [remember, setRemember] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState(
    localStorage.getItem('zelivyaRememberedEmail') || ''
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // REGULAR EXPRESSIONS
  const nameRegex = /^[A-Za-z ]{3,30}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // PASSWORD STRENGTH
  const passwordStrength = () => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (password.length === 0) return '';
    if (score <= 2) return 'Weak';
    if (score <= 4) return 'Medium';

    return 'Strong';
  };

  // FORM SUBMISSION
  const handleSubmit = (e) => {

    e.preventDefault();

    setError('');
    setMessage('');

    // NAME VALIDATION
    if (mode === 'signup') {

      if (!nameRegex.test(name.trim())) {
        setError('Enter a valid name (3-30 letters).');
        return;
      }
    }

    // EMAIL VALIDATION
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    // PASSWORD VALIDATION
    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    // SIGN UP
    if (mode === 'signup') {

      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      const users = JSON.parse(
        localStorage.getItem('zelivyaUsers') || '[]'
      );

      const existingUser = users.find(
        user =>
          user.email.toLowerCase() === email.trim().toLowerCase()
      );

      if (existingUser) {
        setError('Email already registered. Please login.');
        return;
      }

      users.push({
        name: name.trim(),
        email: email.trim(),
        password: password
      });

      localStorage.setItem(
        'zelivyaUsers',
        JSON.stringify(users)
      );

      setMessage('Account created successfully! Please login.');

      setMode('login');
      setName('');
      setPassword('');
      setConfirmPassword('');
      return;
    }

    // LOGIN
    const users = JSON.parse(
      localStorage.getItem('zelivyaUsers') || '[]'
    );

    const validUser = users.find(
      user =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password
    );

    // INVALID LOGIN
    if (!validUser) {
      setError('Incorrect email or password. Please try again.');
      return;
    }

    // REMEMBER ME
    if (remember) {
      localStorage.setItem(
        'zelivyaRememberedEmail',
        email.trim()
      );
    } else {
      localStorage.removeItem('zelivyaRememberedEmail');
    }

    // SAVE LOGIN SESSION FOR DEMO
    localStorage.setItem(
      'zelivyaCurrentUser',
      JSON.stringify({
        name: validUser.name,
        email: validUser.email
      })
    );

    // SUCCESS MESSAGE
    setMessage(`Welcome to ZELIVYA, ${validUser.name}!`);

    // GO TO HOMEPAGE
    navigate('/', { replace: true });
  };

  // FORGOT PASSWORD
  const handleForgotPassword = () => {

    setError('');
    setMessage('');

    if (!emailRegex.test(email.trim())) {
      setError('Please enter your registered email first.');
      return;
    }

    const users = JSON.parse(
      localStorage.getItem('zelivyaUsers') || '[]'
    );

    const userExists = users.some(
      user =>
        user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!userExists) {
      setError('No account found with this email.');
      return;
    }

    setMessage(
      'Password recovery is a demo feature. Please contact ZELIVYA support.'
    );
  };

  return (

    <div className="login-page">

      <div className="login-decoration login-decoration-one"></div>
      <div className="login-decoration login-decoration-two"></div>

      <div className="login-container">

        {/* LEFT IMAGE */}

        <div className="login-image">

          <div className="login-image-content">

            <span>WELCOME TO</span>

            <h1>ZELIVYA</h1>

            <p>Glow • Bloom • Shine • Repeat</p>

            <div className="login-image-line"></div>

            <h2>Your beauty journey starts here.</h2>

            <p className="login-image-description">
              Discover your beauty essentials and celebrate
              the beauty that makes you unique.
            </p>

          </div>

        </div>

        {/* RIGHT FORM */}

        <div className="login-form-section">

          <Link to="/" className="login-home-link">
            ← Back to Home
          </Link>

          <div className="login-heading">

            <span className="login-small-title">
              {mode === 'login'
                ? 'WELCOME BACK'
                : 'JOIN OUR BEAUTY FAMILY'}
            </span>

            <h2>
              {mode === 'login'
                ? 'Hello, Beautiful!'
                : 'Create Account'}
            </h2>

            <p>
              {mode === 'login'
                ? 'Sign in to continue your beauty journey.'
                : 'Create your account and discover more.'}
            </p>

          </div>

          {/* LOGIN AND SIGNUP TABS */}

          <div className="login-tabs">

            <button
              type="button"
              className={mode === 'login' ? 'active' : ''}
              onClick={() => {
                setMode('login');
                setError('');
                setMessage('');
              }}
            >
              Login
            </button>

            <button
              type="button"
              className={mode === 'signup' ? 'active' : ''}
              onClick={() => {
                setMode('signup');
                setError('');
                setMessage('');
              }}
            >
              Sign Up
            </button>

          </div>

          {/* FORM */}

          <form onSubmit={handleSubmit}>

            {/* NAME */}

            {mode === 'signup' && (

              <div className="login-field">

                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

              </div>

            )}

            {/* EMAIL */}

            <div className="login-field">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>

            {/* PASSWORD */}

            <div className="login-field">

              <label>Password</label>

              <div className="password-wrapper">

                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'HIDE' : 'SHOW'}
                </button>

              </div>

              {/* PASSWORD STRENGTH */}

              {mode === 'signup' && password.length > 0 && (

                <div className="password-strength">

                  <div className="strength-track">

                    <div
                      className={`strength-fill ${passwordStrength().toLowerCase()}`}
                    ></div>

                  </div>

                  <small>
                    Password strength: {passwordStrength()}
                  </small>

                </div>

              )}

            </div>

            {/* CONFIRM PASSWORD */}

            {mode === 'signup' && (

              <div className="login-field">

                <label>Confirm Password</label>

                <div className="password-wrapper">

                  <input
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirm(!showConfirm)}
                  >
                    {showConfirm ? 'HIDE' : 'SHOW'}
                  </button>

                </div>

              </div>

            )}

            {/* REMEMBER AND FORGOT */}

            {mode === 'login' && (

              <div className="login-options">

                <label className="remember-option">

                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />

                  Remember me

                </label>

                <button
                  type="button"
                  className="forgot-button"
                  onClick={handleForgotPassword}
                >
                  Forgot password?
                </button>

              </div>

            )}

            {/* ERROR AND SUCCESS */}

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            {message && (
              <div className="login-success">
                {message}
              </div>
            )}

            {/* SUBMIT BUTTON */}

            <button type="submit" className="login-submit">

              {mode === 'login'
                ? 'LOGIN TO ZELIVYA'
                : 'CREATE MY ACCOUNT'}

            </button>

          </form>

          {/* BOTTOM LINK */}

          <div className="login-bottom-text">

            <p>

              {mode === 'login'
                ? "Don't have an account?"
                : 'Already have an account?'}

              {' '}

              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'login' ? 'signup' : 'login');
                  setError('');
                  setMessage('');
                }}
              >
                {mode === 'login' ? 'Sign Up' : 'Login'}
              </button>

            </p>

          </div>

          <div className="login-footer">
            ✦ GLOW • BLOOM • SHINE • REPEAT ✦
          </div>

        </div>

      </div>

    </div>

  );
}

export default Login;
