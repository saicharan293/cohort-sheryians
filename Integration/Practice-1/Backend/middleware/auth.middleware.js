
const jwt = require('jsonwebtoken');

const userVerification = async(req, res, next) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(404).json({
            message: "Token not found, Unauthorized login."
        })
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();
    } catch (error) {
        console.error(error);
    }
}

module.exports = userVerification;