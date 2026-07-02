import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CompassMark from '../components/CompassMark';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function CareerDetail() {
  const { id } = useParams();
  const [path, setPath] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchPath() {
      try {
        const res = await fetch(`${API_URL}/careers/${id}`);
        if (!res.ok) throw new Error('Career path not found');
        const data = await res.json();
        setPath(data.path);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPath();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20">
        <p className="text-slate">Loading...</p>
      </div>
    );
  }

  if (error || !path) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20">
        <p className="text-slate mb-4">Career path not found.</p>
        <Link to="/explore" className="text-ember font-medium hover:text-ember-deep">
          ← Back to all paths
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <Link to="/explore" className="text-sm text-slate hover:text-ink mb-8 inline-block">
        ← Back to all paths
      </Link>

      <p className="text-ember text-sm font-medium uppercase tracking-wide mb-3">
        {path.domain}
      </p>
      <h1 className="font-display text-5xl text-ink mb-4">{path.name}</h1>
      <p className="text-slate text-lg leading-relaxed mb-8 max-w-2xl">
        {path.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-10">
        {path.keySkills.map((skill) => (
          <span
            key={skill}
            className="text-sm px-3 py-1.5 bg-paper-raised border border-line rounded-card text-ink"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="border border-line rounded-card bg-paper-raised p-6 mb-8">
        <p className="text-sm text-slate">Typical salary range</p>
        <p className="font-display text-2xl text-ink mt-1">{path.salaryRange}</p>
      </div>

      <div className="flex items-center gap-2 text-ink mb-6">
        <CompassMark size={18} className="text-ember" />
        <h2 className="font-display text-2xl">Roadmap to get there</h2>
      </div>

      <ol className="space-y-6">
        {path.roadmap.map((item, i) => (
          <li key={item._id || item.step} className="flex gap-5">
            <span className="font-display text-ember text-2xl leading-none w-8">
              {i + 1}
            </span>
            <div>
              <p className="text-ink font-medium">{item.step}</p>
              <p className="text-slate text-sm mt-1">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 border-t border-line pt-8">
        <Link
          to="/resume"
          className="px-6 py-3 rounded-card bg-navy text-paper font-medium hover:bg-navy-deep transition-colors inline-block"
        >
          Build a resume for this path →
        </Link>
      </div>
    </div>
  );
}