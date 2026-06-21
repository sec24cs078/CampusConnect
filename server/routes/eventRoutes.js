const express = require('express');
const router = express.Router();
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getEvents);
router.get('/:id', getEventById);

router.post('/', protect, authorize('admin', 'superadmin'), upload.single('poster'), createEvent);
router.put('/:id', protect, authorize('admin', 'superadmin'), upload.single('poster'), updateEvent);
router.delete('/:id', protect, authorize('admin', 'superadmin'), deleteEvent);

module.exports = router;
