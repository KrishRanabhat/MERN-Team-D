
import { useState } from "react";

const demoCredentials = {
  email: "seller@poshak.com",
  password: "PoshakDemo123!",
};

function SellerLogin({ onLogin, onRegister }) {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();
    if (
      email === demoCredentials.email &&
      formData.password === demoCredentials.password
    ) {
      onLogin();
      return;
    }

    setError("The email or password is incorrect. Check the demo credentials below.");
  };

  const inputClass =
    "w-full rounded-lg border border-[#e5dce3] px-4 py-3 outline-none transition focus:border-[#783c70] focus:ring-1 focus:ring-[#783c70]";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf7f9] px-4 py-10">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-lg md:grid-cols-2">

        {/* Left Side */}
        <div className="flex flex-col justify-center bg-[#783c70] px-8 py-12 text-white md:px-12">

          <h1 className="text-4xl font-bold tracking-wide">
            POSHAK
          </h1>

          <h2 className="mt-8 text-3xl font-semibold">
            Welcome Back!
          </h2>

          <p className="mt-4 leading-7 text-white/80">
            Manage your clothing store, products, orders and
            customers from one place.
          </p>

          <div className="mt-10 border-t border-white/20 pt-6">
            <p className="text-sm text-white/80">
              
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="px-7 py-12 md:px-12">

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              Seller Login
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Enter your account details to access your seller dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="mb-5">
              <label htmlFor="seller-email" className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                id="seller-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={inputClass}
                autoComplete="email"
                required
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="seller-password" className="text-sm font-medium text-gray-700">
                  Password
                </label>

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-xs font-semibold text-[#783c70] hover:underline"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <input
                type={showPassword ? "text" : "password"}
                id="seller-password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={inputClass}
                autoComplete="current-password"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600" role="alert">
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-[#783c70] py-3 font-semibold text-white transition hover:bg-[#63305c]"
            >
              Login to Dashboard
            </button>

          </form>

          <div className="mt-6 rounded-lg bg-[#faf7f9] p-4 text-sm text-gray-700">
            <p className="font-semibold">Frontend demo credentials</p>
            <p className="mt-1">Email: {demoCredentials.email}</p>
            <p>Password: {demoCredentials.password}</p>
          </div>

          <p className="mt-8 text-center text-sm text-gray-600">
            Don't have a seller account?{" "}
            <button
              type="button"
              onClick={onRegister}
              className="font-semibold text-[#783c70] hover:underline"
            >
              Register Now
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}

export default SellerLogin;
