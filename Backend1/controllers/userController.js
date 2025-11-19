const User = require('../models/User');

exports.getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const totalUsers = await User.countDocuments();
    const users = await User.find().select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit);

    res.json({ users, currentPage: page, totalPages: Math.ceil(totalUsers / limit), totalUsers });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deleteUser = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.uploadAvatar = async (req, res) => {
    try {
        if(!req.file) return res.status(400).json({message: "No file uploaded"});
        const imagePath = req.file.path.replace(/\\/g, "/");
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id, { profileImage: imagePath }, { new: true } 
        );
        if (!updatedUser) return res.status(404).json({ message: "User not found" });
        res.json({ message: "Profile image updated", profileImage: updatedUser.profileImage });
    } catch(err) { res.status(500).json({ error: err.message }); }
};