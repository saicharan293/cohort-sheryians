
const jwt = require('jsonwebtoken');

const userVerification = async() =>{
    const token = req.cookies?.token;

    if(!token){
        return res.json(401).json({
            message: "Token not provided, Unauthorized login."
        })
    }

    let decode;
    try {
        decode = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decode;
        next();
    } catch (error) {
        console.error(error);
        res.status(401).json({
            message: "Unauthorised Access"
        })
    }
}

module.exports = userVerification;