const { v4: uuidv4 } = require('uuid');
const User = require('../models/user');

// Signup
const signupUser = async (req, res) => {
  const { username, password } = req.body;
  console.log('Signup payload:', { username, password: password ? '***' : 'missing' });

  try {
    // Validate input
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    if (username.length < 3) {
      return res.status(400).json({ message: 'Username must be at least 3 characters long' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = new User({ username, password });
    await newUser.save();

    console.log('User Created:', { id: newUser._id, username: newUser.username });
    res.status(201).json({ 
      message: 'User created successfully',
      userId: newUser._id,
      username: newUser.username
    });

  } catch (err) {
    console.error('🔥 Signup Error:', err);
    res.status(500).json({ message: 'Error creating user' });
  }
};

// Login
const loginUser = async (req, res) => {
  const { username, password } = req.body;
  console.log('Login attempt for username:', username);

  try {
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = await User.findOne({ username, password });
    if (!user) {
      console.log('Login failed: Invalid credentials for username:', username);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = uuidv4();
    user.token = token;
    await user.save();

    console.log('Login successful for username:', username);
    res.status(200).json({ 
      token, 
      userId: user._id,
      username: user.username,
      message: 'Login successful'
    });
  } catch (err) {
    console.error('🔥 Login Error:', err);
    res.status(500).json({ message: 'Login error' });
  }
};

// List all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password -token');
    res.json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Error fetching users' });
  }
};

module.exports = {
  signupUser,
  loginUser,
  getAllUsers,
};
