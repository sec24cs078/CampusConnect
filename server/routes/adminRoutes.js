const express = require('express');
const router = express.Router();
const { getStats, getAllUsers } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/stats', protect, authorize('superadmin'), getStats);
router.get('/users', protect, authorize('superadmin'), getAllUsers);

module.exports = router;
