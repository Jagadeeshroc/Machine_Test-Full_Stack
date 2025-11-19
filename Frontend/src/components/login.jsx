import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await axios.post('http://localhost:5000/api/login', formData);
      
      // Store token and user data
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      // Navigate
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
      setIsLoading(false);
    }
  };

  return (
    // 1. FIXED GRADIENT: changed 'bg-linear-to-b' to 'bg-gradient-to-b'
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-900 to-green-300 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* 2. WHITE CARD: Changed bg-black to bg-white for readability */}
      <div className="max-w-md w-full bg-gray-900 p-10 rounded-2xl shadow-2xl border border-gray-100">
        
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h2>
          <p className="text-gray-200">Sign in to access your dashboard</p>
        </div>

        {/* Error Message Alert */}
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-5">
            
            {/* Email Input */}
            <div>
                <label className="block text-sm font-semibold text-gray-300 mb-1">Email Address</label>
                <input
                name="email"
                type="email"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white"
                placeholder="you@example.com"
                onChange={handleChange}
                />
            </div>

            {/* Password Input */}
            <div>
                <label className="block text-sm font-semibold text-gray-300 mb-1">Password</label>
                <input
                name="password"
                type="password"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white"
                placeholder="••••••••"
                onChange={handleChange}
                />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-semibold text-white bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Signing In...' : 'Login'}
          </button>
          
          {/* Register Link */}
          <div className="text-center pt-2">
             <p className="text-sm text-gray-600">
               Don't have an account?{' '}
               <Link to="/register" className="font-bold text-green-600 hover:text-green-500 hover:underline transition">
                 Register here
               </Link>
             </p>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Login;