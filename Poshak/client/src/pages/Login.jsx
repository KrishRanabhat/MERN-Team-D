
import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';



function Login() {
  const { login } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');



  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');

    try {
      const response = await API.post('/auth/login', {
        email, password
      });

      login(response.data.user, response.data.token);

      setMessage('Logged in succesfully');

      console.log('Logged in User:', response.data.user);


    } catch (error){
      setError(error.response?.data?.message || 'Login Failed. Please try again.');

    }
  };


  const handleGoogleSuccess = async (credentialResponse) => {
  setMessage('');
  setError('');

  try {
    const response = await API.post('/auth/google', {
      credential: credentialResponse.credential,
    });

    login(response.data.user, response.data.token);

    setMessage('Google login successful!');

    console.log('Google Logged In User:', response.data.user);

  } catch (error) {
    setError(
      error.response?.data?.message ||
      'Google login failed. Please try again.'
    );
  }
};

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EFED]">

      {/* Navbar */}
      <Navbar />

      {/* Login Section */}
      <main className="flex-1 flex justify-center px-5 pt-12 pb-16">

        <div className="w-full max-w-md">

          {/* Heading */}
          <h1 className="text-center text-3xl font-crimson font-bold tracking-wide text-[#75466F] mb-8">
            Welcome Back
          </h1>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-crimson text-[#674B63] mb-2"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email} onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="w-full h-11 border border-[#77716F] rounded-md px-3 bg-transparent outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-crimson text-[#674B63] mb-2"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="w-full h-11 border border-[#77716F] rounded-md px-3 pr-16 bg-transparent outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-crimson text-[#674B63] hover:text-[#43233F]"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="flex justify-between items-center text-sm font-crimson text-[#674B63]">

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-[#75466F]"
                />
                Remember Me
              </label>

              <Link
                to="/forgot-password"
                className="hover:underline"
              >
                Forgot Password?
              </Link>

            </div>
            
            {message && (<p className="text-sm text-green-700 text-center">
              {message}
              </p>
            )}
            
            {error && (<p className="text-sm text-red-600 text-center">
              {error}
              </p>
            )}


            {/* Login Button */}
            <button
              type="submit"
              className="w-full h-11 mt-5 bg-[#804D7D] text-white rounded-md font-crimson font-semibold tracking-wide hover:bg-[#43233F] transition duration-200"
            >
              Login
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 py-2">
              <div className="flex-1 h-px bg-[#C9BFC5]"></div>
              <span className="text-sm font-crimson text-[#674B63]">
                Or
              </span>
              
              <div className="flex-1 h-px bg-[#C9BFC5]"></div>
            </div>
            
            
            {/* Google Login */}
            <div className="flex justify-center">
              <GoogleLogin onSuccess={handleGoogleSuccess}
              onError={() => {
                setError('Google sign-in was unsuccessful. Please try again.');
              }}
              theme="outline"
              size="large"
              shape="rectangular"
              text="continue_with"
              width="350"
              />
            </div>

            {/* Registration Link */}
            <p className="text-center text-sm font-crimson text-[#674B63] pt-4">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="font-bold text-[#75466F] hover:underline"
              >
                Sign Up
              </Link>
            </p>

          </form>

        </div>

        
      </main>

      {/* Footer */}
      <footer className="h-12 bg-[#804D7D]"></footer>

    </div>
  );
}


export default Login;
