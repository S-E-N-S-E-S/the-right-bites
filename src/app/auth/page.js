'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import styles from './auth.module.css';

export default function AuthPage() {
  const router = useRouter();
  const { login, user } = useUser();
  const [isSignUp, setIsSignUp] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }
    if (isSignUp && password !== confirmPass) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      login(username.trim());
      if (user.onboardingComplete) {
        router.push('/dashboard');
      } else {
        router.push('/onboarding');
      }
    }, 800);
  };

  return (
    <div className={styles.authPage}>
      <div className={styles.authLeft}>
        <div className={styles.authBranding}>
          <div className={styles.brandingEmoji}>🥗</div>
          <h1>The Right Bites</h1>
          <p>Your personalized journey to healthier eating starts with a single bite.</p>
          <div className={styles.foodFloat}>
            <span className={styles.float1}>🍎</span>
            <span className={styles.float2}>🥑</span>
            <span className={styles.float3}>🥕</span>
            <span className={styles.float4}>🍇</span>
            <span className={styles.float5}>🌽</span>
          </div>
        </div>
      </div>

      <div className={styles.authRight}>
        <div className={styles.authCard}>
          <div className={styles.authToggle}>
            <button
              className={`${styles.toggleBtn} ${isSignUp ? styles.toggleActive : ''}`}
              onClick={() => setIsSignUp(true)}
            >
              Sign Up
            </button>
            <button
              className={`${styles.toggleBtn} ${!isSignUp ? styles.toggleActive : ''}`}
              onClick={() => setIsSignUp(false)}
            >
              Sign In
            </button>
          </div>

          <h2 className={styles.authTitle}>
            {isSignUp ? 'Create Your Account' : 'Welcome Back!'}
          </h2>
          <p className={styles.authSubtitle}>
            {isSignUp
              ? 'Join thousands on the path to healthier eating'
              : 'Continue your healthy eating journey'}
          </p>

          <form className={styles.authForm} onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label" htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                className="input-field"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                className="input-field"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
              />
            </div>

            {isSignUp && (
              <div className="input-group">
                <label className="input-label" htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  className="input-field"
                  placeholder="Confirm your password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  autoComplete="new-password"
                />
              </div>
            )}

            {error && <p className={styles.error}>{error}</p>}

            <button
              type="submit"
              className={`btn btn-primary btn-lg ${styles.submitBtn}`}
              disabled={loading}
            >
              {loading ? '🍩 Loading...' : isSignUp ? "Let's Go! 🚀" : 'Sign In →'}
            </button>
          </form>

          <p className={styles.authFooter}>
            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            <button className={styles.linkBtn} onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
