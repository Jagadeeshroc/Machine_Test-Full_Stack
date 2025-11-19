import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StartPage = () => {
  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      navigate('/dashboard'); // Redirect to dashboard immediately
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-900 flex flex-col items-center justify-center text-white px-4">
      
      <div className="text-center max-w-2xl space-y-8">
        {/* Logo / Title */}
        <div className="space-y-2">
            <h1 
                className="text-5xl md:text-6xl font-extrabold tracking-tight"
                style={{ fontFamily: '"Playwrite NZ Guides", cursive' }}
            >
                Machine Test
            </h1>
            <p className="text-blue-200 mt-10! text-xl">
                User Management System with Real-time Updates
            </p>
        </div>

        {/* Feature List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mt-10">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                <h3 className="font-bold text-lg mb-2">Admin Power</h3>
                <p className="text-sm text-gray-200">Manage all users, view details, and maintain system integrity.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                <h3 className="font-bold text-lg mb-2">Real-time</h3>
                <p className="text-sm text-gray-200">See who comes online and goes offline instantly via Socket.io.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                <h3 className="font-bold text-lg mb-2">Secure</h3>
                <p className="text-sm text-gray-200">Role-based access control and JWT authentication.</p>
            </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <button 
                onClick={() => navigate('/login')}
                className="px-8 py-3 bg-white text-blue-900 font-bold rounded-full hover:bg-gray-100 transition transform hover:scale-105 shadow-lg"
            >
                Login
            </button>
            <button 
                onClick={() => navigate('/register')}
                className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/20 transition transform hover:scale-105"
            >
                Register New Account
            </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-blue-300 text-sm">
        &copy; {new Date().getFullYear()} Machine Test App. All rights reserved.
      </footer>
    </div>
  );
};

export default StartPage;