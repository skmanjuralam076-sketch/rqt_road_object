    const mongoose = require('mongoose');
    
    const LessonSchema = new mongoose.Schema({
      title: { type: String, required: true },
      videoUrl: { type: String, required: true },
      publicId: { type: String, required: true } // Cloudinary public_id for management
    });
    
    const CourseSchema = new mongoose.Schema({
      title: { type: String, required: true },
      description: { type: String, required: true },
      teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
      thumbnailUrl: { type: String, default: 'https://placehold.co/600x400/000000/FFF?text=Course' },
      lessons: [LessonSchema],
      enrollments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
    }, { timestamps: true });
    
    module.exports = mongoose.model('Course', CourseSchema);
    

