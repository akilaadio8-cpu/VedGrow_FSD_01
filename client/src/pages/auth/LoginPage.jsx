import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Reveal from '../../components/common/Reveal';
import { login } from '../../api/authApi';
import { useAuth } from '../../hooks/useAuth';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await login(form);
      loginUser(data.data.token, data.data.user);
      toast.success('Logged in');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <Reveal>
      <div className="bg-dark-900 sketch-border p-8 rounded-xl w-full max-w-md">
        <Link to="/" className="block text-center mb-6">
          <span className="sketch-heading text-2xl text-dark-100">BlogIT !</span>
        </Link>
        <h1 className="sketch-heading text-3xl text-dark-100 mb-6 text-center">Admin Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1">Password</label>
            <input
              type="password"
              required
              className="w-full bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="sketch-btn w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:opacity-50"
          >
            {submitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="mt-4 text-sm text-center space-y-1">
          <Link to="/register" className="text-blue-400 hover:underline block">Create an account</Link>
          <Link to="/forgot-password" className="text-blue-400 hover:underline block">Forgot password?</Link>
        </div>
        <div className="mt-6 pt-4 border-t border-dark-700 text-center">
          <Link to="/" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
            &larr; Back to Home
          </Link>
        </div>
      </div>
      </Reveal>
    </div>
  );
}
