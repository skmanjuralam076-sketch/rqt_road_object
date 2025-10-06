    const express = require('express');
    const { getMyProfile } = require('../controllers/userController');
    const { protect } = require('../middleware/authMiddleware');
    const router = express.Router();
    
    // Get the profile of the currently logged-in user
    router.get('/me', protect, getMyProfile);
    
    module.exports = router;
    

