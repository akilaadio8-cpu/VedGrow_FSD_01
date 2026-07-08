import { Outlet, Link, useNavigate } from 'react-router-dom';

const navItems = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/blogs', label: 'Blogs' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/tags', label: 'Tags' },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-dark-950">
      <aside className="w-64 bg-dark-900 border-r border-dark-700 flex flex-col">
        <div className="p-4 border-b border-dark-700">
          <h1 className="sketch-heading text-2xl text-dark-100">BlogIT !</h1>
          <p className="sketch-accent text-sm text-dark-500">Admin Panel</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="sketch-heading text-lg block px-4 py-2 rounded text-dark-400 hover:text-dark-100 hover:bg-dark-800 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 mt-4 border-t border-dark-700">
            <Link
              to="/"
              className="block px-4 py-2 rounded text-dark-400 sketch-link"
            >
              &larr; Visit Site
            </Link>
          </div>
        </nav>
        <div className="p-4 border-t border-dark-700">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
