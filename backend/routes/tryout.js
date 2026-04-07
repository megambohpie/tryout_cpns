const express = require('express');
const router = express.Router();
const TryoutController = require('../controllers/tryoutController');
const { authMiddleware, roleAuth } = require('../middleware/auth');

// Public routes
router.get('/sessions', TryoutController.getSessions);
router.get('/sessions/:id', TryoutController.getSessionById);

// Protected user routes
router.post('/attempts', authMiddleware, TryoutController.startAttempt);
router.post('/answers', authMiddleware, TryoutController.submitAnswer);
router.put('/attempts/:id/finish', authMiddleware, TryoutController.finishAttempt);
router.get('/history', authMiddleware, TryoutController.getUserHistory);
router.get('/attempts/:id', authMiddleware, TryoutController.getAttemptDetails);

// Admin only routes
router.post('/sessions', authMiddleware, roleAuth(['superadmin', 'content']), TryoutController.createSession);
router.post('/sessions/:id/questions', authMiddleware, roleAuth(['superadmin', 'content']), TryoutController.addQuestionsToSession);
router.get('/sessions/:id/questions', authMiddleware, roleAuth(['superadmin', 'content']), TryoutController.getSessionQuestions);

module.exports = router;
