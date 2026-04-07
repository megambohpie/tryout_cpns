const express = require('express');
const router = express.Router();
const QuestionController = require('../controllers/questionController');
const { authMiddleware, roleAuth } = require('../middleware/auth');
const { questionValidation, handleValidationErrors } = require('../middleware/validation');

// Public routes
router.get('/categories', QuestionController.getCategories);
router.get('/types', QuestionController.getTypes);
router.get('/random', QuestionController.getRandomQuestions);

// Protected routes
router.get('/', authMiddleware, QuestionController.getQuestions);
router.get('/:id', authMiddleware, QuestionController.getQuestionById);

// Admin only routes
router.post('/', authMiddleware, roleAuth(['superadmin', 'content']), questionValidation, handleValidationErrors, QuestionController.createQuestion);
router.put('/:id', authMiddleware, roleAuth(['superadmin', 'content']), questionValidation, handleValidationErrors, QuestionController.updateQuestion);
router.delete('/:id', authMiddleware, roleAuth(['superadmin', 'content']), QuestionController.deleteQuestion);

module.exports = router;
