import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { verifyEmail } from '../../api/authApi';
import Reveal from '../../components/common/Reveal';

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState('verifying');

  useEffect(() => {
    if (!token) {
      setStatus('invalid');
      return;
    }

    verifyEmail({ token })
      .then(() => {
        setStatus('success');
        toast.success('Email verified');
      })
      .catch((err) => {
        setStatus('error');
        toast.error(err.response?.data?.message || 'Verification failed');
      });
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <Reveal>
      <div className="bg-dark-900 sketch-border p-8 rounded-xl w-full max-w-md text-center">
        <Link to="/" className="block mb-6">
          <span className="sketch-heading text-2xl text-dark-100">BlogIT !</span>
        </Link>
        {status === 'verifying' && <p className="text-dark-400">Verifying your email...</p>}
        {status === 'success' && (
          <>
            <p className="text-green-400 mb-4">Email verified successfully!</p>
            <Link to="/login" className="text-blue-400 hover:underline">Login</Link>
            <div className="mt-4 pt-4 border-t border-dark-700">
              <Link to="/" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
                &larr; Back to Home
              </Link>
            </div>
          </>
        )}
        {status === 'error' && (
          <>
            <p className="text-red-400 mb-4">Verification failed. The link may be expired.</p>
            <Link to="/login" className="text-blue-400 hover:underline">Login</Link>
            <div className="mt-4 pt-4 border-t border-dark-700">
              <Link to="/" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
                &larr; Back to Home
              </Link>
            </div>
          </>
        )}
        {status === 'invalid' && (
          <>
            <p className="text-red-400 mb-4">Invalid verification link.</p>
            <Link to="/login" className="text-blue-400 hover:underline">Login</Link>
            <div className="mt-4 pt-4 border-t border-dark-700">
              <Link to="/" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
                &larr; Back to Home
              </Link>
            </div>
          </>
        )}
      </div>
      </Reveal>
    </div>
  );
}
