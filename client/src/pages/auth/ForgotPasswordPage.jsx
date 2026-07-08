import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { forgotPassword } from '../../api/authApi';
import Reveal from '../../components/common/Reveal';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await forgotPassword({ email });
      setSent(true);
      toast.success('Reset link sent to your email');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send reset email');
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
        <h1 className="sketch-heading text-3xl text-dark-100 mb-6 text-center">Forgot Password</h1>
        {sent ? (
          <div className="text-center">
            <p className="text-green-400 mb-4">Check your email for a reset link.</p>
            <Link to="/login" className="text-blue-400 hover:underline">Back to login</Link>
            <div className="mt-4 pt-4 border-t border-dark-700">
              <Link to="/" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
                &larr; Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-1">Email</label>
              <input
                type="email"
                required
                className="w-full bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="sketch-btn w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:opacity-50"
            >
              {submitting ? 'Sending...' : 'Send Reset Link'}
            </button>
            <p className="text-sm text-center">
              <Link to="/login" className="text-blue-400 hover:underline">Back to login</Link>
            </p>
            <div className="pt-4 border-t border-dark-700 text-center">
              <Link to="/" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
                &larr; Back to Home
              </Link>
            </div>
          </form>
        )}
      </div>
      </Reveal>
    </div>
  );
}
