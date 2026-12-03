const jwt = require('jsonwebtoken');

const userVerification = (req, res, next) =>{
    const token = req.cookies?.token;

    if(!token){
        return res.status(401).json({
            message: "Token not provided, unauthorised access"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();
    } catch (error) {
        console.error(error);
        res.status(401).json({
            message : "Unauthorized access"
        })
        
    }
}

module.exports = userVerification;