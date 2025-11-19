const User = require('../models/User');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log(`New Client Connected: ${socket.id}`);

        socket.on('register_user', async (userId) => {
            if(!userId) return;
            console.log(`User ${userId} is now ONLINE`);
            await User.findByIdAndUpdate(userId, { isOnline: true });
            socket.userId = userId; 
            io.emit('user_status_change', { userId, isOnline: true });
        });

        socket.on('disconnect', async () => {
            console.log(`Client Disconnected: ${socket.id}`);
            if (socket.userId) {
                console.log(`User ${socket.userId} went OFFLINE`);
                await User.findByIdAndUpdate(socket.userId, { isOnline: false });
                io.emit('user_status_change', { userId: socket.userId, isOnline: false });
            }
        });
    });
};