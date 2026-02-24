const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../utils/fileUpload'); // File upload middleware

// ✅ Public routes (no authentication required)
router.post('/register', authController.register);
router.post('/login', authController.login);

// ✅ Protected routes (authentication required)

// Profile management routes
router.get('/profile', protect, authController.getProfile);
router.put('/profile', protect, authController.updateProfile);
router.delete('/profile', protect, authController.deleteProfile); 

// Profile picture routes
router.post(
  '/upload-profile-picture', 
  protect, 
  upload.single('profilePicture'), // 'profilePicture' field name se file expect karega
  authController.uploadProfilePicture
);

router.delete(
  '/profile-picture', 
  protect, 
  authController.removeProfilePicture
);

// Password management
router.post('/changePassword', protect, authController.changePassword);

// Logout route
router.post('/logout', protect, authController.logout);

// Test upload route (optional - for testing)
router.get('/test-upload', protect, (req, res) => {
  res.json({
    success: true,
    message: 'Upload system is working',
    user: req.user.id
  });
});

module.exports = router;