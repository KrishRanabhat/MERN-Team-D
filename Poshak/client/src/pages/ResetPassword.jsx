
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setMessage('Password must contain at least 8 characters.');
      return;
    }

    setMessage('Your password has been updated successfully.');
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

            {/* Message */}
            {message && (
              <p className="text-center text-sm font-crimson text-[#75466F]">
                {message}
              </p>
            )}

            {/* Update Password */}
            <button
              type="submit"
              className="w-full h-11 bg-[#804D7D] text-white rounded-md font-crimson font-semibold hover:bg-[#43233F] transition"
            >
              Update Password
            </button>

          </form>

          <p className="text-center text-sm font-crimson text-[#674B63] mt-8">
            <Link
              to="/login"
              className="font-bold text-[#75466F] hover:underline"
            >
              Back to Login
            </Link>
          </p>

        </div>

      </main>

      <footer className="h-12 bg-[#804D7D]"></footer>

    </div>
  );
}

export default ResetPassword;
