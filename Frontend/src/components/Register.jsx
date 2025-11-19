import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  // --- STATE (Unchanged Logic) ---
  const [formData, setFormData] = useState({
    name: '', dob: '', email: '', password: '', confirmPassword: '',
    role: 'User',
    customRole: '',
    adminSecret: '',
    status: 'Active'
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const { name, dob, email, password, confirmPassword, role, customRole, adminSecret, status } = formData;

  // --- HANDLERS (Unchanged Logic) ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (message.type === 'error') setMessage({ type: '', text: '' });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    setIsLoading(true);
    setMessage({ type: '', text: '' });

    const data = new FormData();
    data.append('name', name);
    data.append('dob', dob);
    data.append('email', email);
    data.append('password', password);
    data.append('role', role);
    data.append('status', status);

    if (role === 'Admin') data.append('adminSecret', adminSecret);
    if (role === 'Other') data.append('customRole', customRole);
    if (file) data.append('profileImage', file);

    try {
      await axios.post('http://localhost:5000/api/register', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage({ type: 'success', text: 'Registration Successful! Redirecting...' });
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Registration failed.' });
      setIsLoading(false);
    }
  };

  // --- RENDER ---
  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-900 to-green-300 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      
      <div className="max-w-3xl w-full space-y-8 bg-white p-10 rounded-2xl shadow-2xl border border-gray-100">
        
        {/* HEADER */}
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Create Account</h2>
          <p className="text-gray-500">Join us today! Please enter your details below.</p>
        </div>

        {/* ALERT MESSAGE */}
        {message.text && (
          <div className={`p-4 rounded-lg text-sm font-medium flex items-center justify-center shadow-sm transition-all duration-300 ${
            message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}

        <form className="mt-8 space-y-8" onSubmit={handleSubmit}>
          
          {/* --- SECTION 1: PROFILE IMAGE & PERSONAL INFO --- */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
            
            {/* Image Upload (Left Side) */}
            <div className="w-full md:w-1/3 flex flex-col items-center space-y-4">
                <div className="relative group cursor-pointer">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-100 shadow-lg">
                        {preview ? (
                            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                            </div>
                        )}
                    </div>
                    <label className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full shadow-md cursor-pointer hover:bg-indigo-700 transition-transform transform hover:scale-105">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                    </label>
                </div>
                <p className="text-xs text-gray-500">Upload Profile Picture</p>
            </div>

            {/* Personal Fields (Right Side) */}
            <div className="w-full md:w-2/3 grid grid-cols-1 gap-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                    <input 
                        name="name" type="text" required 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 outline-none bg-gray-50 focus:bg-white"
                        placeholder="John Doe"
                        value={name} onChange={handleChange} 
                    />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Date of Birth</label>
                        <input 
                            name="dob" type="date" required 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition"
                            value={dob} onChange={handleChange} 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Status</label>
                        <select 
                            name="status" value={status} onChange={handleChange} 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition appearance-none"
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>
                </div>
            </div>
          </div>

          {/* --- SECTION 2: ROLE & SECURITY --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
             
             {/* Role Selection */}
             <div className="col-span-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Account Role</label>
                <select 
                    name="role" value={role} onChange={handleChange} 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition"
                >
                    <option value="User">User</option>
                    <option value="Admin">Admin (Restricted)</option>
                    <option value="Editor">Editor</option>
                    <option value="Other">Other</option>
                </select>

                {/* Conditional Inputs with simple animation effect */}
                {role === 'Admin' && (
                    <div className="mt-3 animate-fade-in-down">
                        <input 
                            type="password" name="adminSecret" 
                            placeholder="Enter Admin Secret Key" 
                            value={adminSecret} onChange={handleChange} 
                            className="w-full px-4 py-3 rounded-lg border-2 border-red-100 bg-red-50 text-red-900 placeholder-red-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                        />
                    </div>
                )}
                {role === 'Other' && (
                    <div className="mt-3 animate-fade-in-down">
                        <input 
                            type="text" name="customRole" 
                            placeholder="Specify Role Title" 
                            value={customRole} onChange={handleChange} 
                            className="w-full px-4 py-3 rounded-lg border border-indigo-200 bg-indigo-50 focus:ring-2 focus:ring-indigo-500 outline-none transition" 
                        />
                    </div>
                )}
             </div>

             {/* Email */}
             <div className="col-span-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                <input 
                    name="email" type="email" required 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition"
                    placeholder="you@example.com"
                    value={email} onChange={handleChange} 
                />
             </div>

             {/* Passwords */}
             <div className="col-span-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                <input 
                    name="password" type="password" required 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition"
                    placeholder="••••••••"
                    value={password} onChange={handleChange} 
                />
             </div>
             <div className="col-span-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Confirm Password</label>
                <input 
                    name="confirmPassword" type="password" required 
                    className={`w-full px-4 py-3 rounded-lg border focus:ring-2 outline-none bg-gray-50 focus:bg-white transition ${
                        confirmPassword && password !== confirmPassword 
                        ? 'border-red-300 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-indigo-500'
                    }`}
                    placeholder="••••••••"
                    value={confirmPassword} onChange={handleChange} 
                />
             </div>
          </div>

          {/* --- SUBMIT --- */}
          <div className="pt-6">
            <button 
                type="submit" disabled={isLoading} 
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg text-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isLoading ? (
                    <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating Account...
                    </span>
                ) : 'Register Account'}
            </button>
          </div>

          <div className="text-center">
             <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="font-bold text-indigo-600 hover:text-indigo-500 hover:underline transition">
                    Log in here
                </Link>
             </p>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Register;