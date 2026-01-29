const roleMiddleware = (allowedRoles) => {

    return (req, res, next) => {
        // 1. Get user's role from req.user (set by authMiddleware)
        const userRole = req.user.role;

        // 2. Convert single role to array for easier checking
        const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

        // 3. Check if user's role is in allowed roles
        if (!rolesArray.includes(userRole)) {
            return res.status(403).json({ 
                message: 'Forbidden:  You are not allowed to access this resource' 
            });
        }

        // 4. Role is allowed, continue to next middleware/controller
        next();
    };
};

module.exports = roleMiddleware;