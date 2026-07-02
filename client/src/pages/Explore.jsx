import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Explore() {
  const [careerPaths, setCareerPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeDomain, setActiveDomain] = useState('All');

  useEffect(() => {
    async function fetchPaths() {
      try {
        const res = await fetch(`${API_URL}/careers`);
        if (!res.ok) throw new Error('Failed to load career paths');
        const data = await res.json();
        setCareerPaths(data.paths);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPaths();
  }, []);

  const domains = ['All', ...new Set(careerPaths.map((p) => p.domain))];

  const filteredPaths =
    activeDomain === 'All'
      ? careerPaths
      : careerPaths.filter((p) => p.domain === activeDomain);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-slate">Loading career paths...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-red-600">Couldn't load career paths: {error}</p>
        <p className="text-slate text-sm mt-2">
          Make sure your backend server is running on port 5000.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <p className="text-ember text-sm font-medium uppercase tracking-wide mb-3">Explore</p>
      <h1 className="font-display text-4xl text-ink mb-4">Career paths</h1>
      <p className="text-slate max-w-lg mb-10">
        Browse paths by domain. Click a card to see the skills, roadmap, and
        salary range for that career.
      </p>

      <div className="flex flex-wrap gap-2 mb-10">
        {domains.map((domain) => (
          <button
            key={domain}
            onClick={() => setActiveDomain(domain)}
            className={`px-4 py-2 rounded-card text-sm font-medium transition-colors ${
              activeDomain === domain
                ? 'bg-navy text-paper'
                : 'border border-line text-slate hover:border-slate hover:text-ink'
            }`}
          >
            {domain}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPaths.map((path) => (
          <Link
            to={`/explore/${path._id}`}
            key={path._id}
            className="border border-line rounded-card p-6 bg-paper-raised hover:border-slate transition-colors block"
          >
            <p className="text-xs text-ember uppercase tracking-wide font-medium mb-2">
              {path.domain}
            </p>
            <h2 className="font-display text-xl text-ink mb-2">{path.name}</h2>
            <p className="text-sm text-slate leading-relaxed mb-4">
              {path.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {path.keySkills.slice(0, 3).map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2 py-1 bg-paper border border-line rounded-card text-slate"
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="text-sm font-medium text-ink">{path.salaryRange}</p>
          </Link>
        ))}
      </div>

      {filteredPaths.length === 0 && (
        <p className="text-slate text-sm">No career paths found in this domain yet.</p>
      )}
    </div>
  );
}