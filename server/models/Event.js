const mongoose = require('mongoose');

const eventSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add an event name'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: [
        'Hackathon',
        'Symposium',
        'Workshop',
        'Technical Event',
        'Cultural Event',
        'Internship Drive',
        'Placement Drive',
      ],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    date: {
      type: Date,
      required: [true, 'Please add a date'],
    },
    venue: {
      type: String,
      required: [true, 'Please add a venue'],
    },
    poster: {
      type: String,
      default: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    },
    registrationFee: {
      type: Number,
      default: 0,
    },
    deadline: {
      type: Date,
      required: [true, 'Please add a registration deadline'],
    },
    contactPerson: {
      name: String,
      phone: String,
      email: String,
    },
    createdBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true,
    },
    college: {
      name: String,
      location: String,
    },
    status: {
      type: String,
      enum: ['active', 'cancelled', 'completed'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Event', eventSchema);
