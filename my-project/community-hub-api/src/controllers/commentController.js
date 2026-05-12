const Comment = require('../models/Comment');
const Post = require('../models/Post');
const { asyncHandler } = require('../middleware/errorHandler');

// Get comments for a post
const getComments = asyncHandler(async (req, res) => {
    const comments = await Comment.find({ post: req.params.postId })
        .populate('author', 'username')
        .sort({ createdAt: -1 });

    res.json(comments);
});

// Add comment to post
const createComment = asyncHandler(async (req, res) => {
    const { content } = req.body;
    const postId = req.params.postId;

    // Verify post exists
    const post = await Post.findById(postId);
    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    const comment = await Comment.create({
        content,
        author: req.user._id,
        post: postId
    });

    await comment.populate('author', 'username');

    res.status(201).json(comment);
});

// Delete comment (only author)
const deleteComment = asyncHandler(async (req, res) => {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
        return res.status(404).json({ error: 'Comment not found' });
    }

    if (comment.author.toString() !== req.user._id.toString()) {
        return res.status(403).json({
            error: 'You can only delete your own comments'
        });
    }

    await Comment.findByIdAndDelete(req.params.commentId);
    res.status(204).send();
});

module.exports = { getComments, createComment, deleteComment };