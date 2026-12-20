
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import API from '../services/api';


function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');



  async function handleSubmit(e) {
    e.preventDefault();

    setError('');
    setMessage('');
    setLoading(true);

    try{
      const response = await API.post('/auth/forgot-password', { email, 

      });

      setMessage(response.data.message);
      setSubmitted(true);

    } catch (error){
      setError(error.response?.data?.message || 'Unable to process your request. Please try again.');
    } finally {
      setLoading(false);
    }

  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EFED]">

      <Navbar />

      <main className="flex-1 flex justify-center items-center px-5 py-12">

        {/* White Background Rectangle */}
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">

          <h1 className="text-center text-3xl font-crimson font-bold text-[#75466F] mb-4">
            Forgot Password?
          </h1>

          <p className="text-center text-sm font-crimson text-[#674B63] mb-8">
            Don't worry! Enter your registered email address
            and we'll help you reset your password.
          </p>

          {error && (<p className="text-center text-sm text-red-600 mb-4">
            {error}
            </p>
          )}

          {!submitted ? (

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-crimson text-[#674B63] mb-2">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-11 border border-[#77716F] rounded-md px-3 bg-transparent outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
                />
              </div>

              {/* Submit Button */}
              <button type="submit"
              disabled={loading}
                className="w-full h-11 bg-[#804D7D] text-white rounded-md font-crimson font-semibold hover:bg-[#43233F] transition disabled:opacity-60"
              >
              {loading ? 'Sending.....' : 'Send Reset Link'}
              </button>

            </form>

          ) : (

            <div className="text-center space-y-4">

              <p className="text-[#674B63] font-crimson">
                {message}
              </p>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setEmail('');
                  setMessage('');
                  setError('');
                }}

                className="text-[#75466F] font-crimson underline"
              >
                Try another email
              </button>

            </div>

          )}

          {/* Back to Login */}
          <p className="text-center text-sm font-crimson text-[#674B63] mt-8">
            Remember your password?{' '}
            <Link
              to="/login"
              className="font-bold text-[#75466F] hover:underline"
            >
              Back to Login
            </Link>
          </p>

        </div>

      </main>

      {/* Footer */}
      <footer className="h-12 bg-[#804D7D]"></footer>

    </div>
  );
}

export default ForgotPassword;
