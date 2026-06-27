import { Link, NavLink } from 'react-router-dom';
import CompassMark from './CompassMark';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/explore', label: 'Explore careers' },
  { to: '/quiz', label: 'Find my path' },
  { to: '/resume', label: 'Resume builder' },
];

export default function NavBar() {
  const { user, logout } = useAuth();
  return (
    <header className="border-b border-line bg-paper">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-navy">
          <CompassMark size={22} className="text-ember" />
          <span className="font-display text-lg tracking-tight">Career Compass</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive ? 'text-ink font-medium' : 'text-slate hover:text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {user ? (
          <div className="flex items-center gap-4">
            <Link to="/my-resumes" className="text-sm text-slate hover:text-ink">
              My resumes
            </Link>
            <span className="text-sm text-slate">Hi, {user.name.split(' ')[0]}</span>
            <button
              onClick={logout}
              className="text-sm font-medium px-4 py-2 rounded-card border border-line text-ink hover:border-slate transition-colors"
            >
              Log out
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="text-sm font-medium px-4 py-2 rounded-card bg-navy text-paper hover:bg-navy-deep transition-colors"
          >
            Log in
          </Link>
        )}
      </nav>
    </header>
  );
}