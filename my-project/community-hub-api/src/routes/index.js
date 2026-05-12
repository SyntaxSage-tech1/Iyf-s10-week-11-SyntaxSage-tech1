const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const postRoutes = require('./posts');

router.use('/auth', authRoutes);
router.use('/posts', postRoutes);

// Health check
router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV
    });
});

module.exports = router;