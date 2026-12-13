
export function requireRole(allowedRoles) {

    return function (req, res, next) {
        const userRole = req.user.role;
    
        if(!req.user || !allowedRoles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                message: "Action forbidden."
            });
        }
    
        next();
    }

}

