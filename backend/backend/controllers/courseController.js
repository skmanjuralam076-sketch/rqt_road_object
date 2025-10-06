    const Course = require('../models/Course');
    const User = require('../models/user');
    const cloudinary = require('cloudinary').v2;
    const path = require('path');
    
    // Configure Cloudinary
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    
    // Create a new course
    exports.createCourse = async (req, res) => {
      const { title, description } = req.body;
      try {
        const newCourse = new Course({
          title,
          description,
          teacher: req.user.id
        });
        const course = await newCourse.save();
        res.json(course);
      } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
      }
    };
    
    // Get all available courses
    exports.getAllCourses = async (req, res) => {
      try {
        const courses = await Course.find().populate('teacher', ['name']);
        res.json(courses);
      } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
      }
    };
    
    // Get a specific course by its ID
    exports.getCourseById = async (req, res) => {
        try {
            const course = await Course.findById(req.params.id).populate('teacher', ['name']);
            if (!course) {
                return res.status(404).json({ msg: 'Course not found' });
            }
            // Check if the user is enrolled or is the teacher
            const isEnrolled = course.enrollments.some(id => id.equals(req.user.id));
            const isTeacher = course.teacher._id.equals(req.user.id);
            
            if (!isEnrolled && !isTeacher) {
                 // If not enrolled, send back course details without lessons
                 const { lessons, ...courseDetails } = course.toObject();
                 return res.json({ ...courseDetails, isEnrolled: false });
            }
    
            res.json({ ...course.toObject(), isEnrolled: true });
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    };
    
    // Add a lesson to a course
    exports.addLessonToCourse = async (req, res) => {
        const { title } = req.body;
        if (!req.file) {
            return res.status(400).json({ msg: 'Video file is required.' });
        }
    
        try {
            const course = await Course.findById(req.params.courseId);
            if (!course) {
                return res.status(404).json({ msg: 'Course not found' });
            }
            // Make sure the user is the teacher of the course
            if (course.teacher.toString() !== req.user.id) {
                return res.status(401).json({ msg: 'User not authorized' });
            }
    
            // Upload video to Cloudinary
            const result = await cloudinary.uploader.upload(req.file.path, {
                resource_type: 'video',
                folder: `gyansetu/courses/${course._id}`
            });
    
            const newLesson = {
                title,
                videoUrl: result.secure_url,
                publicId: result.public_id
            };
            
            course.lessons.push(newLesson);
            await course.save();
            res.json(course);
    
        } catch (err) {
            console.error('Error uploading video:', err);
            res.status(500).send('Server Error');
        }
    };
    
    // Enroll a student in a course
    exports.enrollInCourse = async (req, res) => {
        try {
            const course = await Course.findById(req.params.courseId);
            if (!course) {
                return res.status(404).json({ msg: 'Course not found' });
            }
            
            // Add student to enrollments if not already enrolled
            if (course.enrollments.includes(req.user.id)) {
                return res.status(400).json({ msg: 'Already enrolled in this course' });
            }
    
            course.enrollments.push(req.user.id);
            await course.save();
    
            res.json({ msg: 'Successfully enrolled', course });
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    };
    

