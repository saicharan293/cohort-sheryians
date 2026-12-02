
const jwt = require('jsonwebtoken');

const userValidationCheck = (req, res, next) =>{
    const token = req.cookies?.token;
    if(!token){
        return res.status(401).json({
            message : 'Token not provided, unauthorized access'
        })
    };

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        
        next();
    } catch (error) {
        console.error(error);
        return res.status(401).json({
            message : "User not authorized."
        })
    }
}

module.exports = userValidationCheck;