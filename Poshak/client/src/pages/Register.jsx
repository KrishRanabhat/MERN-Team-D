
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import API from '../services/api';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');


  const handleRegister = async (e) => {
    e.preventDefault();

    setMessage(''); setError('');

    if (password != confirmPassword) {
      setError('The Passwords dont match.');
      return;
    }

    try {
      const response = await API.post('/auth/register', {
        name, email, password
      });

      setMessage(response.data.message);

      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');


    } catch (error) {

      setError(error.response?.data?.message || 'Something went wrong. Please try again.');

    }

  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EFED]">

      <Navbar />

      <main className="flex-1 flex justify-center px-5 py-8">

        <div className="w-full max-w-md">

          <h1 className="text-center text-3xl font-serif font-bold text-[#75466F] mb-2">
            Create Account
          </h1>

          <p className="text-center text-sm text-[#674B63] mb-7">
            Join POSHAK and unlock your style
          </p>

          <form onSubmit={handleRegister} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-sm text-[#674B63] mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name" 
                value={name} onChange={(e) => setName(e.target.value)}
                className="w-full h-10 border border-[#77716F] rounded-md px-3 outline-none focus:border-[#75466F]"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-[#674B63] mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 border border-[#77716F] rounded-md px-3 outline-none focus:border-[#75466F]"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-[#674B63] mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-10 border border-[#77716F] rounded-md px-3 pr-16 outline-none focus:border-[#75466F]"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#674B63]"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm text-[#674B63] mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-10 border border-[#77716F] rounded-md px-3 pr-16 outline-none focus:border-[#75466F]"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#674B63]"
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {message && (<p className="text-sm text-green-700 text-center">
              {message}
              </p>
            )}
            
            {error && (<p className="text-sm text-red-600 text-center">
              {error}
              </p>
            )}

            {/* Register Button */}
            <button
              type="submit"
              className="w-full h-11 bg-[#804D7D] text-white rounded-md font-serif hover:bg-[#43233F] transition"
            >
              Create Account
            </button>

            <p className="text-center text-sm text-[#674B63] pt-2">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold hover:underline">
                Log In
              </Link>
            </p>

          </form>

        </div>

      </main>

      <footer className="h-12 bg-[#804D7D]"></footer>

    </div>
  );
}

export default Register;
