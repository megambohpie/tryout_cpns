const express = require('express');
const router = express.Router();
const AdminAuthController = require('../controllers/adminAuthController');
const { authMiddleware, adminAuth, superAdminAuth } = require('../middleware/auth');
const { adminRegisterValidation, loginValidation, handleValidationErrors } = require('../middleware/validation');

// Public routes
router.post('/login', loginValidation, handleValidationErrors, AdminAuthController.login);

// Protected routes
router.post('/register', authMiddleware, superAdminAuth, adminRegisterValidation, handleValidationErrors, AdminAuthController.register);
router.get('/profile', authMiddleware, adminAuth, AdminAuthController.getProfile);
router.get('/all', authMiddleware, superAdminAuth, AdminAuthController.getAllAdmins);

module.exports = router;
