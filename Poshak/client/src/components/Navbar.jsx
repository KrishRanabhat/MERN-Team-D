import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };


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
        <div className="flex items-center gap-4 text-sm font-crimson text-[#674B63]">
          {user ? (
            <>
          <Link to="/profile" className="hover:text-[#43233F]">
            My Profile
          </Link>
          
          <button onClick={handleLogout} className="hover:text-[#43233F]">
            Log Out
          </button>
            </>
            ) : (
            <>
          <Link to="/login" className="hover:text-[#43233F]">
            Log In
          </Link>
          <span>/</span>
          <Link to="/register" className="hover:text-[#43233F]">
            Sign Up
          </Link>
          </>
        )}

</div>

      </nav>
    </header>

    
  );
}

export default Navbar;
