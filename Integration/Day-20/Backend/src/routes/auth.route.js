const express = require('express');
const { register, login, getMe } = require('../controllers/auth.controller');
const { userVerification }  = require('../middleware/auth.middleware');

const authRouter = express.Router();

// POST /api/auth/register
authRouter.post("/register", register);

// POST /api/auth/login
authRouter.post("/login", login);

// GET /api/auth/get-me
authRouter.get("/get-me", userVerification, getMe)

module.exports = authRouter;
