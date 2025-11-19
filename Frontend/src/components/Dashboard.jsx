import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  
  // Admin & Data State
  const [allUsers, setAllUsers] = useState([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  
  // Socket State
  const [socket, setSocket] = useState(null);

  // --- 1. INITIALIZATION & SOCKET ---
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!token || !storedUser) {
      navigate('/login');
      return;
    }
    
    const parsedUser = JSON.parse(storedUser);
    setCurrentUser(parsedUser);

    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    newSocket.emit('register_user', parsedUser.id);

    newSocket.on('user_status_change', ({ userId, isOnline }) => {
      setAllUsers(prevUsers => prevUsers.map(u => 
        u._id === userId ? { ...u, isOnline } : u
      ));
      
      if (selectedUser && selectedUser._id === userId) {
        setSelectedUser(prev => ({ ...prev, isOnline }));
      }
    });

    return () => newSocket.close();
  }, [navigate]); 

  // --- 2. HANDLERS ---

  const handleLogout = () => {
    if(socket) socket.disconnect();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login'); 
  };

  const handleDeleteUser = async (userId, isOwnAccount = false) => {
    if(!window.confirm("Are you sure you want to delete this account? This cannot be undone.")) return;

    try {
        await axios.delete(`http://localhost:5000/api/users/${userId}`);
        
        if(isOwnAccount) {
            alert("Your account has been deleted.");
            handleLogout();
        } else {
            alert("User deleted successfully.");
            fetchUsers(currentPage);
        }
    } catch (err) {
        alert("Error deleting user: " + (err.response?.data?.message || err.message));
    }
  };

  const fetchUsers = async (page) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/users?page=${page}`);
      setAllUsers(res.data.users);
      setTotalPages(res.data.totalPages);
      setCurrentPage(res.data.currentPage);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  // --- NEW LOGIC: Handle Access Control ---
  const handleAdminClick = () => {
    const isAdminOrEditor = currentUser.role === 'Admin' || currentUser.role === 'Editor';

    if (isAdminOrEditor) {
        // ALLOW ACCESS: Toggle View
        if (!showAdmin) fetchUsers(1);
        setShowAdmin(!showAdmin);
    } else {
        // RESTRICT ACCESS: Prompt to Login as Admin
        const wantToLogin = window.confirm(
            "🔒 Access Restricted\n\nThis dashboard is for Admins only.\nWould you like to Logout and sign in as an Admin?"
        );
        if (wantToLogin) {
            handleLogout();
        }
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) fetchUsers(newPage);
  };

  const handleViewUser = (user) => setSelectedUser(user);
  const closeModal = () => setSelectedUser(null);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  if (!currentUser) return <div className="text-center mt-20 text-gray-600">Loading dashboard...</div>;

  // Helper to check role for rendering UI elements
  const isPrivileged = currentUser.role === 'Admin' || currentUser.role === 'Editor';

  return (
    <div className="min-h-screen bg-gray-50 py-10 font-sans relative">
      
      {/* HEADER */}
      <header className="bg-white shadow-sm mb-10 border-b border-gray-200">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
             <h1 className="text-2xl font-bold text-gray-900 tracking-tight" style={{ fontFamily: '"Playwrite NZ Guides", cursive' }}>
                Machine Test
             </h1>
             <p className="text-xs text-gray-400 mt-1">Real-time User Management System</p>
          </div>
          
          <div className="flex gap-3">
            {/* --- BUTTON VISIBLE TO EVERYONE --- */}
            <button 
                onClick={handleAdminClick} 
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-all ${
                    showAdmin 
                    ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
            >
                {/* Icon Changes based on Role */}
                {isPrivileged ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                ) : (
                    <span className="text-lg">🔒</span>
                )}
                
                {/* Text Logic */}
                {showAdmin ? 'Hide User List' : 'User Dashboard'}
            </button>

            <button 
                onClick={handleLogout} 
                className="bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
                Logout
            </button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8 px-4">
            
        {/* LOGGED IN USER CARD */}
        <div className="bg-white shadow-lg rounded-2xl border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-8 transition-shadow hover:shadow-xl">
            <div className="relative shrink-0">
                <div className="p-1 bg-white border-2 border-dashed border-indigo-200 rounded-full">
                    <img 
                        className="h-28 w-28 object-cover rounded-full" 
                        src={currentUser.profileImage ? `http://localhost:5000/${currentUser.profileImage}` : 'https://via.placeholder.com/150'} 
                        alt="Profile" 
                    />
                </div>
                <span className="absolute bottom-2 right-2 flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 border-2 border-white"></span>
                </span>
            </div>
            <div className="flex-1 text-center md:text-left space-y-2">
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{currentUser.name}</h2>
                <p className="text-gray-500 font-medium">{currentUser.email}</p>
                
                <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 pt-2">
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-green-100 text-green-700 border border-green-200">
                        ● Online
                    </span>
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200">
                        {currentUser.role}
                    </span>
                </div>
            </div>
            
            {/* USER: DELETE OWN ACCOUNT BUTTON */}
            <div className="mt-4 md:mt-0">
                 <button 
                    onClick={() => handleDeleteUser(currentUser.id, true)}
                    className="text-sm text-gray-400 hover:text-red-600 hover:underline transition-colors font-medium"
                 >
                    Delete My Account
                 </button>
            </div>
        </div>

        {/* ADMIN TABLE SECTION */}
        {showAdmin && (
            <div className="bg-white shadow-xl rounded-2xl border border-gray-100 overflow-hidden animate-fade-in-up">
                <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">Registered Users</h3>
                    <span className="text-xs font-semibold bg-white border border-gray-300 px-3 py-1 rounded-full">Page {currentPage} / {totalPages}</span>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">User Profile</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date Joined</th> 
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Live</th>
                        <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {allUsers.map((u) => (
                        <tr key={u._id} className="hover:bg-blue-50 transition-colors duration-150">
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                <div className="relative h-10 w-10 shrink-0">
                                    <img className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-sm" src={u.profileImage ? `http://localhost:5000/${u.profileImage}` : 'https://via.placeholder.com/40'} alt="" />
                                </div>
                                <div className="ml-4">
                                    <div className="text-sm font-bold text-gray-900">{u.name}</div>
                                    <div className="text-xs text-gray-500">{u.email}</div>
                                </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{formatDate(u.createdAt)}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2.5 py-0.5 inline-flex text-xs font-bold rounded-full border ${
                                    u.role === 'Admin' ? 'bg-purple-50 text-purple-700 border-purple-200' : 
                                    u.role === 'Editor' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                                    'bg-blue-50 text-blue-700 border-blue-200'
                                }`}>
                                {u.role || 'User'}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2.5 py-0.5 inline-flex text-xs font-bold rounded-full ${u.status === 'Inactive' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                {u.status || 'Active'}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                {u.isOnline ? (
                                    <div className="flex items-center">
                                        <span className="h-2.5 w-2.5 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                                        <span className="text-xs font-medium text-green-700">Active</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center">
                                        <span className="h-2.5 w-2.5 rounded-full bg-gray-300 mr-2"></span>
                                        <span className="text-xs font-medium text-gray-500">Offline</span>
                                    </div>
                                )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                                <button onClick={() => handleViewUser(u)} className="text-indigo-600 hover:text-indigo-900 font-semibold transition">Details</button>
                                {currentUser.role === 'Admin' && (
                                    <button onClick={() => handleDeleteUser(u._id)} className="text-red-500 hover:text-red-700 font-semibold transition">Delete</button>
                                )}
                            </td>
                        </tr>
                        ))}
                    </tbody>
                    </table>
                </div>
                
                <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3">
                    <button disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition">Previous</button>
                    <button disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition">Next</button>
                </div>
            </div>
        )}
      </main>

      {/* MODAL */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={closeModal}>
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden transform scale-100 transition-transform" onClick={(e) => e.stopPropagation()}>
                
                {/* Header */}
                <div className="flex justify-between items-center px-6 py-4 border-b bg-gray-50">
                    <h3 className="text-lg font-bold text-gray-800">User Details</h3>
                    <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
                </div>

                {/* Body */}
                <div className="p-8 flex flex-col items-center">
                    <div className="relative mb-5 group">
                        <div className="p-1 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full">
                            <img 
                                className="h-32 w-32 rounded-full object-cover border-4 border-white" 
                                src={selectedUser.profileImage ? `http://localhost:5000/${selectedUser.profileImage}` : 'https://via.placeholder.com/150'} 
                                alt="Profile" 
                            />
                        </div>
                        <span className={`absolute bottom-2 right-2 block h-6 w-6 rounded-full border-4 border-white ${selectedUser.isOnline ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900">{selectedUser.name || "No Name"}</h2>
                    <p className="text-sm text-gray-500 font-medium mb-6">{selectedUser.email || "No Email"}</p>

                    <div className="w-full bg-gray-50 rounded-xl p-5 space-y-4 border border-gray-100">
                        <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                            <span className="text-gray-500 text-sm font-medium">Role</span>
                            <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{selectedUser.role}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                            <span className="text-gray-500 text-sm font-medium">Status</span>
                            <span className={`font-bold text-sm flex items-center gap-1 ${selectedUser.isOnline ? 'text-green-600' : 'text-gray-500'}`}>
                                {selectedUser.isOnline ? '● Online' : '○ Offline'}
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-500 text-sm font-medium">Joined</span>
                            <span className="text-gray-800 font-semibold text-sm">{formatDate(selectedUser.createdAt)}</span>
                        </div>
                    </div>
                </div>
           </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;