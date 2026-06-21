const Event = require('../models/Event');
const User = require('../models/User');
const Registration = require('../models/Registration');

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/SuperAdmin
exports.getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalEvents = await Event.countDocuments();
    const totalRegistrations = await Registration.countDocuments();
    
    // Get analytics by category
    const categoryStats = await Event.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    // Get recent events
    const recentEvents = await Event.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      totalUsers,
      totalEvents,
      totalRegistrations,
      categoryStats,
      recentEvents
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Manage all users
// @route   GET /api/admin/users
// @access  Private/SuperAdmin
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
