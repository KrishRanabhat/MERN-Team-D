
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import API from '../services/api';

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage('');
    setError('');

    if (!token) {
      setError('Invalid password reset link. Please request a new one.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    try {
      setLoading(true);

      const response = await API.post('/auth/reset-password', {
        token,
        newPassword: password,
      });

      setMessage(response.data.message);
      setSuccess(true);

      setPassword('');
      setConfirmPassword('');

    } catch (error) {
      setError(
        error.response?.data?.message ||
        'Unable to reset password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EFED]">

      <Navbar />

      <main className="flex-1 flex justify-center items-center px-5 py-12">

        <div className="w-full max-w-md">

          <h1 className="text-center text-3xl font-crimson font-bold text-[#75466F] mb-3">
            Reset Password
          </h1>

          <p className="text-center text-sm font-crimson text-[#674B63] mb-8">
            Create a new password for your POSHAK account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* New Password */}
            <div>
              <label
                htmlFor="newPassword"
                className="block text-sm font-crimson text-[#674B63] mb-2"
              >
                New Password
              </label>

              <div className="relative">
                <input
                  id="newPassword"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  required
                  minLength={8}
                  disabled={success}
                  className="w-full h-11 border border-[#77716F] rounded-md px-3 pr-16 bg-transparent outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-crimson text-[#674B63]"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-crimson text-[#674B63] mb-2"
              >
                Confirm New Password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                  minLength={8}
                  disabled={success}
                  className="w-full h-11 border border-[#77716F] rounded-md px-3 pr-16 bg-transparent outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-crimson text-[#674B63]"
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-center text-sm font-crimson text-red-600">
                {error}
              </p>
            )}

            {/* Success Message */}
            {message && (
              <p className="text-center text-sm font-crimson text-green-700">
                {message}
              </p>
            )}

            {/* Update Password */}
            {!success && (
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-[#804D7D] text-white rounded-md font-crimson font-semibold hover:bg-[#43233F] transition disabled:opacity-60"
              >
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            )}

            {success && (
              <Link
                to="/login"
                className="block text-center w-full h-11 leading-[44px] bg-[#804D7D] text-white rounded-md font-crimson font-semibold hover:bg-[#43233F] transition"
              >
                Back to Login
              </Link>
            )}

          </form>

          {!success && (
            <p className="text-center text-sm font-crimson text-[#674B63] mt-8">
              <Link
                to="/login"
                className="font-bold text-[#75466F] hover:underline"
              >
                Back to Login
              </Link>
            </p>
          )}

        </div>

      </main>

      <footer className="h-12 bg-[#804D7D]"></footer>

    </div>
  );
}

export default ResetPassword;
