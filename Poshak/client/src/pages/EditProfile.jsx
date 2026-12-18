
import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';

function EditProfile() {
  const navigate = useNavigate();
  const { user, token, login } = useContext(AuthContext);

  const [ formData, setFormData ] = useState({
    name:'',
    email:'',
    phone:'',
    address:'',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Fetch Profile Information
  useEffect(() => {
    const fetchProfile = async() => {
      try {
        const response = await API.get('/users/profile');

        setFormData({
          name: response.data.user.name || '',
          email: response.data.user.email || '',
          phone: response.data.user.phone || '',
          address: response.data.user.address || ''
        });


      } catch (error) {
        setError(error.response?.data?.message || 'Unable to load profile information.')
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle Input Changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

  }

  // Submit updated profile
  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);

    try {
      const response = await API.put('/users/profile', {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
      });
      
      // Update authentication information
      login(response.data.user.name, token);
      setMessage('Profile updated Successfully.');
      navigate('/profile');


    } catch (error){
      setError(error.response?.data?.message || 'Unable to Update Profile. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-center mt-10">Loadng Profile.....</p>
  }

  if (error && !formData.email) {
    return <p className="text-center mt-10 text-red-600">{error}</p>
  }

  // Temporary customer information
  // const [formData, setFormData] = useState({
  //   name: 'Krish Ranabhat',
  //   email: 'krish@example.com',
  //   phone: '+977 9800000000',
  //   address: 'Kathmandu, Nepal',
  // });


  return (
    <div className="min-h-screen flex flex-col bg-[#F0EFED]">
      <Navbar />

      <main className="flex-1 w-full max-w-3xl mx-auto px-5 py-10">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-crimson font-bold text-[#75466F]">
            Edit Profile
          </h1>

          <p className="text-sm font-crimson text-[#674B63] mt-2">
            Update your personal information.
          </p>
        </div>

        {/* Edit Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-sm p-6 md:p-8 space-y-6"
        >

          {error && (
            <p className="text-red-600 text-sm">{error}</p>
          )}

          {message && (
            <p className="text-green-600 text-sm">{message}</p>
          )}

          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-crimson text-[#674B63] mb-2"
            >
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full h-11 border border-[#C9BFC5] rounded-md px-3 outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-crimson text-[#674B63] mb-2"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              readOnly
              className="w-full h-11 border border-[#C9BFC5] rounded-md px-3 outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
            />
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-crimson text-[#674B63] mb-2"
            >
              Phone Number
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className="w-full h-11 border border-[#C9BFC5] rounded-md px-3 outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F]"
            />
          </div>

          {/* Address */}
          <div>
            <label
              htmlFor="address"
              className="block text-sm font-crimson text-[#674B63] mb-2"
            >
              Address
            </label>

            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className="w-full border border-[#C9BFC5] rounded-md px-3 py-2 outline-none focus:border-[#75466F] focus:ring-1 focus:ring-[#75466F] resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-3">

            <button
              type="submit"
              className="flex-1 h-11 bg-[#804D7D] text-white rounded-md font-crimson font-semibold hover:bg-[#43233F] transition duration-200"
            >
              {saving ? 'Saving.....': 'Save Changes'}
            </button>
            <Link
            to="/profile"
            className="flex-1 h-11 border border-[#804D7D] text-[#75466F] rounded-md font-crimson flex items-center justify-center hover:bg-[#E7DED6] transition duration-200"
            >
            Cancel
            </Link>

          </div>
        </form>
      </main>

      <footer className="h-12 bg-[#804D7D]"></footer>
    </div>
  );
}

export default EditProfile;
