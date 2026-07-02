import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function MyResumes() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login');
      return;
    }

    async function fetchResumes() {
      try {
        const res = await fetch(`${API_URL}/resumes`, { credentials: 'include' });
        if (!res.ok) throw new Error('Failed to load resumes');
        const data = await res.json();
        setResumes(data.resumes);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchResumes();
  }, [user, authLoading, navigate]);

  async function handleDelete(id) {
    const confirmed = window.confirm('Delete this resume? This cannot be undone.');
    if (!confirmed) return;

    try {
      const res = await fetch(`${API_URL}/resumes/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to delete');
      setResumes((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      alert('Could not delete resume. Try again.');
    }
  }

  function handleEdit(id) {
    navigate(`/resume?id=${id}`);
  }

  if (authLoading || loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20">
        <p className="text-slate">Loading your resumes...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <p className="text-ember text-sm font-medium uppercase tracking-wide mb-3">
        Your account
      </p>
      <h1 className="font-display text-4xl text-ink mb-4">My resumes</h1>
      <p className="text-slate mb-10">
        View, edit, or delete the resumes you've saved.
      </p>

      {error && <p className="text-red-600 mb-6">{error}</p>}

      {resumes.length === 0 ? (
        <div className="border border-line rounded-card p-8 bg-paper-raised text-center">
          <p className="text-slate mb-4">You haven't saved any resumes yet.</p>
          <Link
            to="/resume"
            className="px-5 py-2.5 rounded-card bg-navy text-paper font-medium hover:bg-navy-deep transition-colors inline-block"
          >
            Build your first resume
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="border border-line rounded-card p-5 bg-paper-raised flex items-center justify-between"
            >
              <div>
                <p className="font-medium text-ink">{resume.title || 'Untitled resume'}</p>
                <p className="text-sm text-slate mt-1">
                  {resume.fullName || 'No name set'} · Last updated{' '}
                  {new Date(resume.updatedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(resume._id)}
                  className="text-sm text-ember hover:text-ember-deep font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(resume._id)}
                  className="text-sm text-slate hover:text-red-600 font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8">
        <Link
          to="/resume"
          className="text-sm text-slate hover:text-ink underline"
        >
          + Start a new resume
        </Link>
      </div>
    </div>
  );
}