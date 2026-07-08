import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';


const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/blogs', label: 'Blogs' },
];

export default function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-dark-200">
      <nav className="sticky top-0 z-50 bg-dark-900/80 backdrop-blur-md border-b sketch-border" style={{ borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="sketch-heading text-2xl text-dark-100">
            BlogIT !
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                 className="text-sm text-dark-400 hover:text-dark-100 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <Link
                to="/admin"
                className="sketch-btn text-sm px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                className="sketch-btn text-sm px-4 py-2 border border-dark-600 text-dark-300 rounded-lg hover:bg-dark-800 hover:text-dark-100"
              >
                Login
              </Link>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-dark-400 hover:text-dark-100"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-dark-700 bg-dark-900 px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block text-sm text-dark-400 hover:text-dark-100 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="block text-sm px-4 py-2 bg-blue-600 text-white rounded-lg text-center"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block text-sm px-4 py-2 border border-dark-600 text-dark-300 rounded-lg text-center hover:bg-dark-800"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </nav>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-dark-900 border-t border-dark-700 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <Link to="/" className="sketch-heading text-xl text-dark-100">BlogIT !</Link>
          <p className="text-sm text-dark-500 mt-2">
            &copy; {new Date().getFullYear()} BlogIT !. Built with React & Express.
          </p>
        </div>
      </footer>
    </div>
  );
}
