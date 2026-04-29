import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';
import '../styles/auth.css';

function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!role) return;
    setLoading(true);
    try {
      await signup({ email, password, role, displayName });
      navigate('/dashboard');
    } catch {
      // Error handled by store
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-effects">
        <div className="auth-bg-orb auth-bg-orb-1" />
        <div className="auth-bg-orb auth-bg-orb-2" />
      </div>

      <div className="auth-container auth-container-wide slide-up">
        <div className="auth-header">
          <div className="auth-logo">
            <span className="auth-logo-icon">⚡</span>
            <h1>Model Builder</h1>
          </div>
          <p className="auth-subtitle">Create your account and start building.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="auth-error fade-in" onClick={clearError}>
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="signup-name">Display Name</label>
            <input
              id="signup-name"
              className="form-input"
              type="text"
              placeholder="Your name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              className="form-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              className="form-input"
              type="password"
              placeholder="Min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>

          <div className="form-group">
            <label className="form-label">I am a...</label>
            <div className="role-selector">
              <button
                type="button"
                className={`role-card ${role === 'professional' ? 'role-card-active' : ''}`}
                onClick={() => setRole('professional')}
              >
                <span className="role-icon">💼</span>
                <span className="role-title">ML Professional</span>
                <span className="role-desc">Concise, technical workflow with full control</span>
              </button>
              <button
                type="button"
                className={`role-card ${role === 'student' ? 'role-card-active' : ''}`}
                onClick={() => setRole('student')}
              >
                <span className="role-icon">🎓</span>
                <span className="role-title">Student / Learner</span>
                <span className="role-desc">Guided experience with explanations</span>
              </button>
            </div>
          </div>

          <button
            className="btn btn-primary btn-lg auth-submit"
            type="submit"
            disabled={loading || !role}
          >
            {loading ? <span className="spinner" /> : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
