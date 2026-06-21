const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Event = require('./models/Event');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Event.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create Super Admin
    const superAdmin = await User.create({
      name: 'Super Admin',
      email: 'admin@campusconnect.com',
      password: hashedPassword,
      role: 'superadmin'
    });

    // Create College Admins
    const admin1 = await User.create({
      name: 'Oxford Admin',
      email: 'admin@oxford.edu',
      password: hashedPassword,
      role: 'admin',
      college: { name: 'Oxford Institute', location: 'UK' }
    });

    const admin2 = await User.create({
      name: 'Stanford Admin',
      email: 'admin@stanford.edu',
      password: hashedPassword,
      role: 'admin',
      college: { name: 'Stanford University', location: 'USA' }
    });

    // Create Students
    await User.create({
      name: 'John Doe',
      email: 'john@student.com',
      password: hashedPassword,
      role: 'student'
    });

    // Create Events
    const events = [
      {
        name: 'Global Hackathon 2024',
        category: 'Hackathon',
        description: 'A 48-hour challenge to build innovative solutions for global sustainability.',
        date: new Date('2024-10-15'),
        venue: 'Main Hall',
        poster: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        registrationFee: 200,
        deadline: new Date('2024-10-10'),
        createdBy: admin1._id,
        college: { name: 'Oxford Institute', location: 'UK' }
      },
      {
        name: 'Tech Symposium',
        category: 'Symposium',
        description: 'Explore the latest in AI, Blockchain, and Quantum Computing with industry experts.',
        date: new Date('2024-11-20'),
        venue: 'Virtual',
        poster: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        registrationFee: 0,
        deadline: new Date('2024-11-15'),
        createdBy: admin2._id,
        college: { name: 'Stanford University', location: 'USA' }
      },
      {
        name: 'Digital Marketing Workshop',
        category: 'Workshop',
        description: 'Learn the secrets of SEO, SEM, and Social Media Marketing in this intensive day-long session.',
        date: new Date('2024-12-05'),
        venue: 'Room 302',
        poster: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        registrationFee: 500,
        deadline: new Date('2024-12-01'),
        createdBy: admin1._id,
        college: { name: 'Oxford Institute', location: 'UK' }
      }
    ];

    await Event.insertMany(events);

    console.log('Data Seeded Successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
