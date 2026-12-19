// Course controller with role checks and lesson upload
const mongoose = require('mongoose');
const Course = require('../models/Course');

// GET /courses (Public)
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('instructor', 'name email role')
      .sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load courses.', error: error.message });
  }
};

// GET /courses/:id (Public)
const getCourseById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course ID.' });
    }

    const course = await Course.findById(req.params.id).populate(
      'instructor',
      'name email role'
    );

    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load course.', error: error.message });
  }
};

// POST /courses (Instructor or Admin)
const createCourse = async (req, res) => {
  try {
    const { title, description, category, price } = req.body;

    if (!title || !description || !category || price === undefined || price === '') {
      return res.status(400).json({
        message: 'Title, description, category, and price are required.',
      });
    }

    if (Number(price) < 0) {
      return res.status(400).json({ message: 'Price cannot be negative.' });
    }

    const course = await Course.create({
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      price: Number(price),
      instructor: req.user._id,
    });

    const populated = await Course.findById(course._id).populate(
      'instructor',
      'name email role'
    );

    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create course.', error: error.message });
  }
};

// PUT /courses/:id (Course owner Instructor or Admin)
const updateCourse = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course ID.' });
    }

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    // Check ownership (unless admin)
    if (
      req.user.role !== 'admin' &&
      course.instructor.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'You can only edit your own courses.' });
    }

    const { title, description, category, price } = req.body;
    if (title !== undefined) course.title = title.trim();
    if (description !== undefined) course.description = description.trim();
    if (category !== undefined) course.category = category.trim();
    if (price !== undefined) course.price = Number(price);

    await course.save();

    const populated = await Course.findById(course._id).populate(
      'instructor',
      'name email role'
    );
    res.json(populated);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update course.', error: error.message });
  }
};

// DELETE /courses/:id (Course owner Instructor or Admin)
const deleteCourse = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course ID.' });
    }

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    // Check ownership (unless admin)
    if (
      req.user.role !== 'admin' &&
      course.instructor.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'You can only delete your own courses.' });
    }

    await course.deleteOne();
    res.json({ message: 'Course deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete course.', error: error.message });
  }
};

// POST /courses/:id/lessons (Course owner Instructor or Admin)
const addLesson = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course ID.' });
    }

    const { title, content, videoUrl } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Lesson title and content are required.' });
    }

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    if (
      req.user.role !== 'admin' &&
      course.instructor.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: 'You can only add lessons to your own courses.',
      });
    }

    course.lessons.push({
      title: title.trim(),
      content: content.trim(),
      videoUrl: videoUrl ? videoUrl.trim() : '',
    });

    await course.save();

    const populated = await Course.findById(course._id).populate(
      'instructor',
      'name email role'
    );
    res.status(201).json({
      message: 'Lesson added successfully!',
      course: populated,
    });
  } catch (error) {
    res.status(400).json({ message: 'Failed to add lesson.', error: error.message });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  addLesson,
};
