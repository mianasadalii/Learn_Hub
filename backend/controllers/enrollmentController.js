// Enrollment controller for students
const mongoose = require('mongoose');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// POST /enroll (Student) - enroll logged-in student in a course
const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId || !mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ message: 'Please provide a valid course ID.' });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    const existing = await Enrollment.findOne({
      student: req.user._id,
      course: courseId,
    });

    if (existing) {
      return res.status(400).json({ message: 'You are already enrolled in this course.' });
    }

    const enrollment = await Enrollment.create({
      student: req.user._id,
      course: courseId,
      progress: 0,
    });

    const populated = await Enrollment.findById(enrollment._id).populate({
      path: 'course',
      populate: { path: 'instructor', select: 'name email' },
    });

    res.status(201).json({
      message: 'Enrolled successfully!',
      enrollment: populated,
    });
  } catch (error) {
    res.status(500).json({ message: 'Enrollment failed.', error: error.message });
  }
};

// GET /my-courses (Student) - list logged-in student's enrolled courses
const getMyCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate({
        path: 'course',
        populate: { path: 'instructor', select: 'name email' },
      })
      .sort({ createdAt: -1 });

    // Filter out any enrollment whose course was deleted
    const validEnrollments = enrollments.filter((item) => item.course !== null);

    res.json(validEnrollments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load enrolled courses.', error: error.message });
  }
};

// PUT /enrollments/:id/progress (Student) - update course progress (0-100)
const updateProgress = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid enrollment ID.' });
    }

    const progress = Number(req.body.progress);
    if (Number.isNaN(progress) || progress < 0 || progress > 100) {
      return res.status(400).json({ message: 'Progress must be a number between 0 and 100.' });
    }

    const enrollment = await Enrollment.findById(req.params.id);
    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found.' });
    }

    if (enrollment.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update your own progress.' });
    }

    enrollment.progress = progress;
    await enrollment.save();

    res.json({
      message: 'Progress updated!',
      enrollment,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update progress.', error: error.message });
  }
};

module.exports = { enrollCourse, getMyCourses, updateProgress };
