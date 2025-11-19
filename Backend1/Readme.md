# 🚀 User Management System - Backend (MVC)

This is a robust **Node.js & Express** backend built using the **MVC (Model-View-Controller)** architecture. It provides authentication, role-based access control, file uploads, and **Real-time User Status** updates using Socket.io.

## ✨ Features

* **Authentication:** Secure Register & Login using JWT (JSON Web Tokens).
* **Role-Based Access:** Supports `User`, `Admin`, and `Editor` roles.
* **Real-Time Status:** Tracks if users are **Online/Offline** instantly via Socket.io.
* **File Upload:** Profile picture upload using Multer.
* **CRUD:** Admin can view all users and delete accounts.
* **Pagination:** User list API supports pagination.
* **Security:** Password hashing (Bcrypt) and Environment variables.

## 🛠️ Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (Mongoose)
* **Real-time:** Socket.io
* **Auth:** JWT & Bcryptjs
* **File Handling:** Multer

---

## 📂 Folder Structure

```text
backend/
│
├── config/db.js              # Database connection logic
├── controllers/              # Logic for Auth and User operations
├── middleware/               # Multer (File Upload) config
├── models/                   # Mongoose Schemas
├── routes/                   # API Routes definitions
├── sockets/                  # Real-time Socket.io logic
├── uploads/                  # Stores user profile images
├── .env                      # Environment variables
└── server.js                 # Application Entry Point



# Navigate to backend folder
cd backend1

# Install packages
npm install



PORT=5000
MONGO_URI=mongodb://localhost:27017/userauth_db
JWT_SECRET=your_super_secret_jwt_key_change_this
ADMIN_SECRET_KEY=jagan143



# Start server
node server.js

# Output should be:
# Server running on http://localhost:5000
# MongoDB Connected