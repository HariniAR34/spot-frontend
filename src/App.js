import { useState } from 'react';
import './App.css';

function App() {
  const apiBaseUrl = 'https://spot-backend-6qtt.onrender.com' || 'http://localhost:5001';
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!formData.password.trim()) {
      nextErrors.password = 'Password is required.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (fieldErrors[name] || submitError) {
      setFieldErrors((current) => ({
        ...current,
        [name]: '',
      }));
      setSubmitError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateForm();
    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError('');

      const response = await fetch(`${apiBaseUrl}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Login failed.');
      }

      setUserEmail(result.user.email);
      setIsLoggedIn(true);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoggedIn) {
    return (
      <main className="dashboard-shell">
        <section className="dashboard-card">
          <span className="brand-mark">Spotify Clone</span>
          <h1>Welcome back.</h1>
          <p>
            You are signed in as <strong>{userEmail}</strong>.
          </p>
          <p className="dashboard-copy">
            This is a dummy dashboard screen displayed after a successful login.
          </p>
          <button
            className="secondary-button"
            type="button"
            onClick={() => {
              setIsLoggedIn(false);
              setFormData({ email: '', password: '' });
              setFieldErrors({});
              setSubmitError('');
              setUserEmail('');
            }}
          >
            Log out
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="login-shell">
      <section className="login-hero">
        <div className="hero-badge">Premium login experience</div>
        <h1>Sign in to keep the music going.</h1>
        <p>
          A clean, focused login screen with responsive form handling, frontend
          validation, and a mock backend authentication flow.
        </p>
      </section>

      <section className="login-card" aria-label="Login form">
        <div className="card-topline">Spotify Clone</div>
        <h2>Log in</h2>
        <p className="card-subtitle">Use your email and password to continue.</p>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@domain.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
          />
          {fieldErrors.email ? <span className="field-error">{fieldErrors.email}</span> : null}

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
          />
          {fieldErrors.password ? <span className="field-error">{fieldErrors.password}</span> : null}

          {submitError ? <div className="submit-error">{submitError}</div> : null}

          <button className="primary-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Log in'}
          </button>
        </form>

        <div className="demo-note">
          Demo credentials: <strong>harini@spotifyclone.com</strong> / <strong>spotify123</strong>
        </div>
      </section>
    </main>
  );
}

export default App;
