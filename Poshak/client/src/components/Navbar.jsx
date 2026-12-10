
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="w-full px-6 md:px-8 py-5">
      <nav className="flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/login"
          className="text-2xl font-crimson font-bold tracking-wide text-[#75466F]"
        >
          Poshak
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-crimson text-[#674B63]">
          <a href="#" className="hover:text-[#43233F]">
            Home
          </a>

          <a href="#" className="hover:text-[#43233F]">
            Latest Arrivals
          </a>

          <a href="#" className="hover:text-[#43233F]">
            Categories
          </a>
        </div>

        {/* Authentication Links */}
        <div className="flex items-center gap-2 text-sm font-crimson text-[#674B63]">
          <Link to="/login" className="hover:text-[#43233F]">
            Log In
          </Link>

          <span>/</span>

          <Link to="/register" className="hover:text-[#43233F]">
            Sign Up
          </Link>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
