    const express = require('express');
    const { createCourse, getAllCourses, getCourseById, addLessonToCourse, enrollInCourse } = require('../controllers/courseController');
    const { protect, isTeacher } = require('../middleware/authMiddleware');
    const upload = require('../middleware/uploadMiddleware');
    const router = express.Router();
    
    // Get all courses (publicly accessible)
    router.get('/', getAllCourses);
    
    // Get a single course by its ID (needs authentication)
    router.get('/:id', protect, getCourseById);
    
    // Create a new course (only for teachers)
    router.post('/', protect, isTeacher, createCourse);
    
    // Add a new lesson with video to a course (only for teachers)
    router.post('/:courseId/lessons', protect, isTeacher, upload.single('video'), addLessonToCourse);
    
    // Enroll a student in a course
    router.post('/:courseId/enroll', protect, enrollInCourse);
    
    module.exports = router;
    

