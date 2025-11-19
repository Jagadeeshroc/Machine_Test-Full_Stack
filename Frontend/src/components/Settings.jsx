import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Settings = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!token || !storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleDeleteAccount = async () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
        setIsDeleting(true);
        try {
            await axios.delete(`http://localhost:5000/api/users/${user.id}`);
            
            // Clear local storage and redirect to Register page
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            alert('Account deleted successfully.');
            navigate('/register');
        } catch (err) {
            console.error(err);
            alert('Failed to delete account.');
            setIsDeleting(false);
        }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button 
            onClick={() => navigate('/dashboard')}
            className="mb-6 text-indigo-600 hover:text-indigo-800 font-medium flex items-center"
        >
            ← Back to Dashboard
        </button>

        <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Account Settings
                </h3>
                <div className="mt-2 max-w-xl text-sm text-gray-500">
                    <p>Manage your account preferences and danger zone actions.</p>
                </div>
            </div>

            {/* General Settings (Placeholder) */}
            <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
                <h4 className="text-md font-medium text-gray-900">General Information</h4>
                <div className="mt-4 space-y-4">
                    <p className="text-sm text-gray-600">Email Notifications: <span className="text-green-600 font-bold">On</span></p>
                    <p className="text-sm text-gray-600">Language: <span className="font-bold">English</span></p>
                </div>
            </div>

            {/* Danger Zone */}
            <div className="border-t border-gray-200 px-4 py-5 sm:p-6 bg-red-50">
                <h4 className="text-md font-bold text-red-800">Danger Zone</h4>
                <div className="mt-2 max-w-xl text-sm text-red-700">
                    <p>Once you delete your account, there is no going back. Please be certain.</p>
                </div>
                <div className="mt-5">
                    <button
                        onClick={handleDeleteAccount}
                        disabled={isDeleting}
                        type="button"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:text-sm"
                    >
                        {isDeleting ? 'Deleting...' : 'Delete My Account'}
                    </button>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;