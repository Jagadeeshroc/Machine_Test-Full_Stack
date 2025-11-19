require('dotenv').config(); // Load .env variables
const express = require('express');
const http = require('http');
const cors = require('cors');
const fs = require('fs');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const socketHandler = require('./sockets/socketHandler');

// Initialize App & Server
const app = express();
const server = http.createServer(app);

// Connect to Database
connectDB();

// Ensure Uploads Directory Exists
if (!fs.existsSync('./uploads')){
    fs.mkdirSync('./uploads');
}

// Middleware
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api', authRoutes); // Handles /api/register, /api/login
app.use('/api/users', userRoutes); // Handles /api/users...

// Socket.io Setup
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});
socketHandler(io);

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));