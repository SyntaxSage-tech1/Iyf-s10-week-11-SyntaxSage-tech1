// Validate post input
const validatePost = (req, res, next) => {
    const { title, content } = req.body;
    const errors = [];

    if (!title || title.length < 3) {
        errors.push('Title must be at least 3 characters');
    }
    if (!content || content.length < 10) {
        errors.push('Content must be at least 10 characters');
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    next();
};

// Validate registration input
const validateRegister = (req, res, next) => {
    const { username, email, password } = req.body;
    const errors = [];

    if (!username || username.length < 3) {
        errors.push('Username must be at least 3 characters');
    }
    if (!email || !email.match(/^\S+@\S+\.\S+$/)) {
        errors.push('Please provide a valid email');
    }
    if (!password || password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    next();
};

module.exports = { validatePost, validateRegister };