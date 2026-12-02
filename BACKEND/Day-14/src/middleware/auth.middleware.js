const jwt = require('jsonwebtoken');

const identifyUser = async(req, res, next) => {
    const token = req.cookies?.token;
    
    if(!token){
        return res.status(401).json({
            message: "Token not provided, unauthorized access"
        })
    }

    let decoded;

    try {

        decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 1. Attach user payload to req so controllers can access req.user.id
        req.user = decoded; 
        
        // 2. Pass control to the next middleware or controller
        next(); 
        
    } catch (error) {
        return res.status(401).json({
            message: "User not authorized."
        })
    }
}

module.exports = identifyUser