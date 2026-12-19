// Optional helper script to add demo users & courses for testing
// Run with: npm run seed
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear old demo data
    await Enrollment.deleteMany();
    await Course.deleteMany();
    await User.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@learnhub.com',
      password,
      role: 'admin',
    });

    const instructor = await User.create({
      name: 'Sarah Instructor',
      email: 'instructor@learnhub.com',
      password,
      role: 'instructor',
    });

    const student = await User.create({
      name: 'Ali Student',
      email: 'student@learnhub.com',
      password,
      role: 'student',
    });

    const course1 = await Course.create({
      title: 'React Basics for Beginners',
      description: 'Learn components, props, state, hooks, and React Router step by step.',
      category: 'Frontend',
      price: 0,
      instructor: instructor._id,
      lessons: [
        {
          title: 'Introduction to React',
          content: 'React is a JavaScript library for building user interfaces using reusable components.',
          videoUrl: '',
        },
        {
          title: 'Understanding useState & useEffect',
          content: 'Use useState for local component data and useEffect to fetch data from APIs.',
          videoUrl: '',
        },
      ],
    });

    await Course.create({
      title: 'Node.js & Express REST APIs',
      description: 'Build clean REST APIs with Express, MongoDB, Mongoose, and JWT authentication.',
      category: 'Backend',
      price: 29,
      instructor: instructor._id,
      lessons: [
        {
          title: 'Setting Up Express',
          content: 'Install express, dotenv, and cors to create your first backend server.',
          videoUrl: '',
        },
      ],
    });

    await Enrollment.create({
      student: student._id,
      course: course1._id,
      progress: 50,
    });

    console.log('\nDemo accounts created (password for all: password123):');
    console.log(`  Admin:      ${admin.email}`);
    console.log(`  Instructor: ${instructor.email}`);
    console.log(`  Student:    ${student.email}`);
    console.log('\nSeeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
