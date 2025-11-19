const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { name, dob, email, password, role, status, adminSecret } = req.body;

  if (!name || !dob || !email || !password) return res.status(400).json({ message: 'Please enter all fields' });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    let finalRole = 'User';
    if (role === 'Admin') {
        if (adminSecret === process.env.ADMIN_SECRET_KEY) {
            finalRole = 'Admin';
        } else {
            return res.status(400).json({ message: 'Invalid Admin Secret Code' });
        }
    } else if (role === 'Editor') {
        finalRole = 'Editor';
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const imagePath = req.file ? req.file.path.replace(/\\/g, "/") : '';

    const newUser = new User({
      name, dob, email, password: hashedPassword, profileImage: imagePath,
      role: role || 'User',
      status: status || 'Active',
      isOnline: false 
    });

    const savedUser = await newUser.save();
    const token = jwt.sign({ id: savedUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.json({ token, user: { id: savedUser._id, name: savedUser.name, role: savedUser.role } });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Please enter all fields' });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User does not exist' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // Note: isOnline is updated via Socket, but we can return true here for UI immediate feedback
    res.json({
      token,
      user: {
        id: user._id, name: user.name, email: user.email,
        profileImage: user.profileImage, role: user.role, status: user.status, isOnline: true
      },
    });
  } catch (err) { res.status(500).json({ error: err.message }); }
};