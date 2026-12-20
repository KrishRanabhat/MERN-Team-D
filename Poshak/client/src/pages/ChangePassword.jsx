
import { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import Navbar from '../components/Navbar';

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage('');
    setError('');

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    if (newPassword.length < 8) {
      setError('New password must contain at least 8 characters.');
      return;
    }

    if (currentPassword === newPassword) {
      setError('New password must be different from your current password.');
      return;
    }

    try {
      setSaving(true);

      const response = await API.put('/users/change-password', {
        currentPassword,
        newPassword,
      });

      setMessage(response.data.message || 'Password changed successfully!');

      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');

    } catch (error) {
      setError(
        error.response?.data?.message ||
        'Unable to change password. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EFED]">

      <Navbar />

      <main className="flex-1 flex justify-center items-center px-5 py-12">

        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">

          <h1 className="text-center text-3xl font-crimson font-bold text-[#75466F] mb-4">
            Change Password
          </h1>

          <p className="text-center text-sm font-crimson text-[#674B63] mb-8">
            Update your password to keep your POSHAK account secure.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Current Password */}
            <div>
              <label className="block text-sm font-crimson text-[#674B63] mb-2">
                Current Password
              </label>

              <div className="relative">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  required
                  className="w-full h-11 border border-[#77716F] rounded-md px-3 pr-16 bg-transparent outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
                />

                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-crimson text-[#674B63]"
                >
                  {showCurrent ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-crimson text-[#674B63] mb-2">
                New Password
              </label>

              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  required
                  minLength={8}
                  className="w-full h-11 border border-[#77716F] rounded-md px-3 pr-16 bg-transparent outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
                />

                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-crimson text-[#674B63]"
                >
                  {showNew ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Confirm New Password */}
            <div>
              <label className="block text-sm font-crimson text-[#674B63] mb-2">
                Confirm New Password
              </label>

              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                  minLength={8}
                  className="w-full h-11 border border-[#77716F] rounded-md px-3 pr-16 bg-transparent outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-crimson text-[#674B63]"
                >
                  {showConfirm ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Success Message */}
            {message && (
              <p className="text-center text-sm text-green-700 font-crimson">
                {message}
              </p>
            )}

            {/* Error Message */}
            {error && (
              <p className="text-center text-sm text-red-600 font-crimson">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full h-11 bg-[#804D7D] text-white rounded-md font-crimson font-semibold hover:bg-[#43233F] transition disabled:opacity-60"
            >
              {saving ? 'Updating...' : 'Update Password'}
            </button>

          </form>

          <p className="text-center text-sm font-crimson text-[#674B63] mt-8">
            <Link
              to="/profile"
              className="font-bold text-[#75466F] hover:underline"
            >
              Back to Profile
            </Link>
          </p>

        </div>

      </main>

      <footer className="h-12 bg-[#804D7D]"></footer>

    </div>
  );
}

export default ChangePassword;
