const express = require('express');
const router = express.Router();
const {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    likePost
} = require('../controllers/postController');
const {
    getComments,
    createComment,
    deleteComment
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');
const { validatePost } = require('../middleware/validate');

// Public routes
router.get('/', getAllPosts);
router.get('/:id', getPostById);

// Protected routes
router.post('/', protect, validatePost, createPost);
router.put('/:id', protect, validatePost, updatePost);
router.delete('/:id', protect, deletePost);
router.patch('/:id/like', protect, likePost);

// Comment routes nested under posts
router.get('/:postId/comments', getComments);
router.post('/:postId/comments', protect, createComment);
router.delete('/:postId/comments/:commentId', protect, deleteComment);

module.exports = router;