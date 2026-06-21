const Event = require('../models/Event');

// @desc    Get all events with advanced filtering
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res) => {
  try {
    const { category, search, college, startDate, endDate } = req.query;
    let query = { status: 'active' };

    if (category && category !== 'All') query.category = category;
    if (college) query['college.name'] = { $regex: college, $options: 'i' };
    
    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Date range filter
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const events = await Event.find(query).sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single event
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('createdBy', 'name email');
    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an event with optional poster upload
exports.createEvent = async (req, res) => {
  try {
    const data = JSON.parse(req.body.data || '{}');
    
    // Handle poster path
    let posterPath = data.poster;
    if (req.file) {
      posterPath = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    const event = await Event.create({
      ...data,
      poster: posterPath,
      createdBy: req.user._id,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update an event
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (event) {
      if (
        event.createdBy.toString() !== req.user._id.toString() &&
        req.user.role !== 'superadmin'
      ) {
        return res.status(403).json({ message: 'Not authorized to update this event' });
      }

      const data = req.body.data ? JSON.parse(req.body.data) : req.body;
      
      // Update poster if new file uploaded
      if (req.file) {
        data.poster = `http://localhost:5000/uploads/${req.file.filename}`;
      }

      const updatedEvent = await Event.findByIdAndUpdate(
        req.params.id,
        data,
        { new: true }
      );
      res.json(updatedEvent);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an event
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (event) {
      if (event.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'superadmin') {
        return res.status(403).json({ message: 'Not authorized' });
      }
      await Event.findByIdAndDelete(req.params.id);
      res.json({ message: 'Event removed' });
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
