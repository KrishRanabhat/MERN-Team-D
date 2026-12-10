
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

          <form className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-sm text-[#674B63] mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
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
