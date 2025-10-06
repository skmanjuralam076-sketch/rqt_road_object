0    const jwt = require('jsonwebtoken');
    
    // Middleware to protect routes that require a logged-in user
    exports.protect = (req, res, next) => {
      const token = req.header('x-auth-token');
      if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
      }
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
      } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
      }
    };
    
    // Middleware to check if the user is a teacher
    exports.isTeacher = (req, res, next) => {
      if (req.user.role !== 'teacher') {
        return res.status(403).json({ msg: 'Access denied. Teachers only.' });
      }
      next();
    };
    

