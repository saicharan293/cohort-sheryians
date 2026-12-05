
const express = require('express');
const userVerification = require('../middleware/auth.middleware');

const userRouter = express.Router();

//POST /api/users/follow/:toWhoId [protected]
userRouter.post("/follow/:toWhoId", userVerification);