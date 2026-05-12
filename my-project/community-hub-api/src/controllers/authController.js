const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { asyncHandler } = require('../middleware/errorHandler');

// Generate JWT
const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
};

// Register
const register = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({
        $or: [{ email }, { username }]
    });

    if (existingUser) {
        return res.status(400).json({
            error: 'User with this email or username already exists'
        });
    }

    // Create user (password gets hashed automatically by pre-save hook)
    const user = await User.create({ username, email, password });

    const token = generateToken(user._id);

    res.status(201).json({
        message: 'User registered successfully',
        token,
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    });
});

// Login
const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: 'Please provide email and password'
        });
    }

    // Find user and explicitly select password (since it's excluded by default)
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Compare password using model method
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    res.json({
        message: 'Login successful',
        token,
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    });
});

// Get current user
const getMe = asyncHandler(async (req, res) => {
    // req.user is attached by protect middleware
    const user = await User.findById(req.user.id);

    res.json({
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
    });
});

module.exports = { register, login, getMe };