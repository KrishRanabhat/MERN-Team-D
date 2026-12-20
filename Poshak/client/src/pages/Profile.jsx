
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useState, useEffect, useContext} from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Fetch logged in user's profile
  useEffect(() => {
    const fetchProfile = async() => {
      try {
        const response = await API.get('/users/profile');
        setUser(response.data.user);

      } catch (error) {
        setError(error.response?.data?.message || 'Unable to retrieve profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []); 


  // Logout function
  const handleLogout = () => {
    logout();
    navigate('/login');
  };


  if (loading) {
    return <p className="text-center mt-10">Loading Profile.....</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-600">{error}</p>;
  }

  if (!user) {
    return <p className="text-center mt-10">Profile Not Found.</p>;
  }

  // Temporary Test sample of customer data.
  // const user = {
  //   name: 'Krish Ranabhat',
  //   email: 'krish@example.com',
  //   phone: '+977 9800000000',
  //   address: 'Kathmandu, Nepal',
  // };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EFED]">
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 py-10">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-crimson font-bold text-[#75466F]">
            My Account
          </h1>

          <p className="text-sm font-crimson text-[#674B63] mt-2">
            Manage your personal information and account.
          </p>
        </div>

        {/* Profile Header */}
        <section className="bg-white rounded-lg p-6 shadow-sm flex flex-col sm:flex-row items-center gap-5 mb-8">
          <div className="w-20 h-20 rounded-full bg-[#E7DED6] flex items-center justify-center">
            <span className="text-3xl font-crimson font-bold text-[#75466F]">
              {user.name.charAt(0)}
            </span>
          </div>

          <div className="text-center sm:text-left flex-1">
            <h2 className="text-2xl font-crimson font-bold text-[#43233F]">
              {user.name}
            </h2>

            <p className="text-sm text-[#674B63] mt-1">
              {user.email}
            </p>

            <p className="text-xs text-[#77716F] mt-2">
              Customer Account
            </p>
          </div>

          <Link
            to="/edit-profile"
            className="px-5 py-2 bg-[#804D7D] text-white rounded-md font-crimson hover:bg-[#43233F] transition duration-200"
          >
            Edit Profile
          </Link>
        </section>

        {/* Personal Information */}
        <section className="bg-white rounded-lg p-6 shadow-sm mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-crimson font-bold text-[#43233F]">
              Personal Information
            </h2>

            <Link
              to="/edit-profile"
              className="text-sm font-crimson text-[#75466F] hover:underline"
            >
              Edit
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-[#77716F] mb-1">Full Name</p>
              <p className="font-crimson text-[#29252A]">{user.name}</p>
            </div>

            <div>
              <p className="text-sm text-[#77716F] mb-1">Email Address</p>
              <p className="font-crimson text-[#29252A]">{user.email}</p>
            </div>

            <div>
              <p className="text-sm text-[#77716F] mb-1">Phone Number</p>
              <p className="font-crimson text-[#29252A]">{user.phone}</p>
            </div>

            <div>
              <p className="text-sm text-[#77716F] mb-1">Address</p>
              <p className="font-crimson text-[#29252A]">{user.address}</p>
            </div>
          </div>
        </section>

        {/* Account Navigation */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-crimson font-bold text-[#43233F] mb-2">
              My Orders
            </h3>

            <p className="text-sm text-[#77716F] mb-4">
              View and track your previous purchases.
            </p>

            <p className="text-sm font-crimson text-[#75466F]">
              Order history section will be connected later.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-crimson font-bold text-[#43233F] mb-2">
              My Wishlist
            </h3>

            <p className="text-sm text-[#77716F] mb-4">
              Keep track of the products you love.
            </p>

            <p className="text-sm font-crimson text-[#75466F]">
              Wishlist section will be connected later.
            </p>
          </div>

        </section>


{/* Account Security */}
<section className="w-full bg-white rounded-lg p-6 md:p-8 shadow-sm border border-[#EEE7ED] mt-8 mb-8">

  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

    {/* Security Information */}
    <div className="flex items-start gap-4">

      <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-lg bg-[#F5EDF4]">
        <span className="text-2xl">🔒</span>
      </div>

      <div>
        <h2 className="text-xl font-crimson font-bold text-[#43233F] mb-2">
          Account Security
        </h2>

        <p className="text-sm text-[#77716F] leading-relaxed">
          Protect your account and personal information by keeping your
          password secure and updating it regularly.
        </p>
        
      </div>

    </div>

    {/* Change Password Button */}
    <div className="sm:flex-shrink-0 sm:ml-4">

      <Link
        to="/change-password"
        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#804D7D] text-white rounded-md font-crimson hover:bg-[#43233F] transition duration-200"
      >
        <span>Change Password</span>
        <span>→</span>
      </Link>

    </div>

  </div>

</section>


        {/* Logout */}
        <div className="mt-8 text-right">
          <button onClick={handleLogout} 
          className="inline-block border border-[#804D7D] text-[#75466F] px-6 py-2 rounded-md 
          font-crimson hover:bg-[#804D7D] hover:text-white transition duration-200">

            Logout
          </button>
        </div>

      </main>      

      <footer className="h-12 bg-[#804D7D]"></footer>
    </div>
  );
}

export default Profile;
