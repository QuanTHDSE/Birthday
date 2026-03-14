const Visitor = require('../models/Visitor');

// Middleware to validate and optionally require visitor_id from cookies
exports.validateVisitor = async (req, res, next) => {
    try {
        const visitor_id = req.cookies.visitor_id;

        if (visitor_id) {
            // Verify visitor exists in database
            const visitor = await Visitor.findById(visitor_id);
            if (visitor) {
                req.visitor_id = visitor_id;
            }
        }

        next();
    } catch (error) {
        console.error('Error in visitor middleware:', error);
        next();
    }
};

// Middleware to require valid visitor_id (for protected routes)
exports.requireVisitor = async (req, res, next) => {
    try {
        const visitor_id = req.cookies.visitor_id;

        if (!visitor_id) {
            return res.status(401).json({ error: 'Visitor session required. Call POST /api/start first.' });
        }

        const visitor = await Visitor.findById(visitor_id);
        if (!visitor) {
            return res.status(401).json({ error: 'Invalid visitor session' });
        }

        req.visitor_id = visitor_id;
        next();
    } catch (error) {
        console.error('Error in requireVisitor middleware:', error);
        res.status(500).json({ error: 'Server error' });
    }
};
