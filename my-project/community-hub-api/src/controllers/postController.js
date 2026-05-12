const Post = require('../models/Post');
const Comment = require('../models/Comment');
const { asyncHandler } = require('../middleware/errorHandler');

// Get all posts with filtering, sorting, pagination
const getAllPosts = asyncHandler(async (req, res) => {
    const { author, search, sort, page = 1, limit = 10 } = req.query;

    let query = {};
    let sortOption = { createdAt: -1 }; // Default: newest first

    // Filter by author ID
    if (author) {
        query.author = author;
    }

    // Text search
    if (search) {
        query.$text = { $search: search };
    }

    // Sorting
    if (sort === 'oldest') {
        sortOption = { createdAt: 1 };
    } else if (sort === 'popular') {
        sortOption = { likes: -1 };
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const posts = await Post.find(query)
        .populate('author', 'username email') // Replace author ID with user data
        .sort(sortOption)
        .skip(skip)
        .limit(parseInt(limit));

    const total = await Post.countDocuments(query);

    res.json({
        posts,
        pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            pages: Math.ceil(total / parseInt(limit))
        }
    });
});

// Get single post with comments
const getPostById = asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id)
        .populate('author', 'username email');

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    // Get comments for this post
    const comments = await Comment.find({ post: req.params.id })
        .populate('author', 'username')
        .sort({ createdAt: -1 });

    res.json({
        post,
        comments
    });
});

// Create post (protected - uses req.user from auth middleware)
const createPost = asyncHandler(async (req, res) => {
    const { title, content, tags } = req.body;

    const post = await Post.create({
        title,
        content,
        author: req.user._id, // From protect middleware
        tags: tags || []
    });

    // Populate author info before sending response
    await post.populate('author', 'username email');

    res.status(201).json(post);
});

// Update post (only author can edit)
const updatePost = asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id);

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    // Check ownership
    if (post.author.toString() !== req.user._id.toString()) {
        return res.status(403).json({
            error: 'You can only edit your own posts'
        });
    }

    const { title, content, tags, published } = req.body;

    post.title = title || post.title;
    post.content = content || post.content;
    if (tags) post.tags = tags;
    if (published !== undefined) post.published = published;

    await post.save();
    await post.populate('author', 'username email');

    res.json(post);
});

// Delete post (only author or admin)
const deletePost = asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id);

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    // Check ownership or admin
    if (post.author.toString() !== req.user._id.toString() && 
        req.user.role !== 'admin') {
        return res.status(403).json({
            error: 'You do not have permission to delete this post'
        });
    }

    // Delete associated comments first
    await Comment.deleteMany({ post: req.params.id });
    
    await Post.findByIdAndDelete(req.params.id);

    res.status(204).send();
});

// Like post
const likePost = asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id);

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    post.likes++;
    await post.save();
    await post.populate('author', 'username email');

    res.json(post);
});

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    likePost
};