import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-20">
      <p className="text-ember text-sm font-medium uppercase tracking-wide mb-3">
        Welcome back
      </p>
      <h1 className="font-display text-3xl text-ink mb-8">Log in</h1>

      {error && (
        <p className="text-sm text-red-600 mb-4 bg-red-50 border border-red-200 rounded-card px-3 py-2">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-3 py-2.5 border border-line rounded-card text-sm bg-paper-raised"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-3 py-2.5 border border-line rounded-card text-sm bg-paper-raised"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 rounded-card bg-navy text-paper font-medium hover:bg-navy-deep transition-colors disabled:opacity-60"
        >
          {loading ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <p className="text-sm text-slate mt-6">
        Don't have an account?{' '}
        <Link to="/register" className="text-ember hover:text-ember-deep font-medium">
          Register
        </Link>
      </p>
    </div>
  );
}