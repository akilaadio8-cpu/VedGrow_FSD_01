import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { resetPassword } from '../../api/authApi';
import Reveal from '../../components/common/Reveal';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [newPassword, setNewPassword] = useState('');
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    setSubmitting(true);
    try {
      await resetPassword({ token, newPassword });
      setDone(true);
      toast.success('Password reset successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <Reveal>
        <div className="bg-dark-900 sketch-border p-8 rounded-xl w-full max-w-md text-center">
          <Link to="/" className="block mb-6">
          <span className="sketch-heading text-2xl text-dark-100">BlogIT !</span>
          </Link>
          <p className="text-red-400">Invalid reset link.</p>
          <Link to="/forgot-password" className="text-blue-400 hover:underline mt-2 inline-block">Request a new one</Link>
          <div className="mt-4 pt-4 border-t border-dark-700">
            <Link to="/" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
              &larr; Back to Home
            </Link>
          </div>
        </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <Reveal>
      <div className="bg-dark-900 sketch-border p-8 rounded-xl w-full max-w-md">
        <Link to="/" className="block text-center mb-6">
          <span className="sketch-heading text-2xl text-dark-100">BlogIT !</span>
        </Link>
            <h1 className="sketch-heading text-3xl text-dark-100 mb-6 text-center">Reset Password</h1>
        {done ? (
          <div className="text-center">
            <p className="text-green-400 mb-4">Password has been reset.</p>
            <Link to="/login" className="text-blue-400 hover:underline">Login</Link>
            <div className="mt-4 pt-4 border-t border-dark-700">
              <Link to="/" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
                &larr; Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-1">New Password</label>
              <input
                type="password"
                required
                minLength={8}
                className="w-full bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="sketch-btn w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:opacity-50"
            >
              {submitting ? 'Resetting...' : 'Reset Password'}
            </button>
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
