    const User = require('../models/user');
    const Course = require('../models/Course');
    
    // Get the profile for the logged-in user, including their courses
    exports.getMyProfile = async (req, res) => {
        try {
            const user = await User.findById(req.user.id).select('-password');
            if (!user) {
                return res.status(404).json({ msg: 'User not found' });
            }
    
            let courses;
            if (user.role === 'teacher') {
                // Find courses created by the teacher
                courses = await Course.find({ teacher: req.user.id });
            } else {
                // Find courses the student is enrolled in
                courses = await Course.find({ 'enrollments': req.user.id });
            }
            
            res.json({ user, courses });
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    };
    

