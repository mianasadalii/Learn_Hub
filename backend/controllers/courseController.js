// Controller for Course CRUD operations
const mongoose = require('mongoose');
const Course = require('../models/Course');

// GET /courses - get all courses
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('instructor', 'name email role')
      .sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load courses', error: error.message });
  }
};

// GET /courses/:id - get one course by id
const getCourseById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course ID' });
    }

    const course = await Course.findById(req.params.id).populate(
      'instructor',
      'name email role'
    );

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load course', error: error.message });
  }
};

// POST /courses - create a new course
const createCourse = async (req, res) => {
  try {
    const { title, description, instructor, category, price } = req.body;

    if (!title || !description || !category || price === undefined || price === '') {
      return res.status(400).json({
        message: 'Title, description, category, and price are required',
      });
    }

    const newCourse = await Course.create({
      title,
      description,
      instructor: instructor || null,
      category,
      price: Number(price),
    });

    const savedCourse = await Course.findById(newCourse._id).populate(
      'instructor',
      'name email role'
    );

    res.status(201).json(savedCourse);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create course', error: error.message });
  }
};

// PUT /courses/:id - update a course
const updateCourse = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course ID' });
    }

    const { title, description, category, price } = req.body;

    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      { title, description, category, price: Number(price) },
      { new: true, runValidators: true }
    ).populate('instructor', 'name email role');

    if (!updatedCourse) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(updatedCourse);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update course', error: error.message });
  }
};

// DELETE /courses/:id - delete a course
const deleteCourse = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course ID' });
    }

    const deletedCourse = await Course.findByIdAndDelete(req.params.id);

    if (!deletedCourse) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete course', error: error.message });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};
