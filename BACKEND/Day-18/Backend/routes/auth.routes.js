const express = require('express');
const { registerUser, loginUser, getMe } = require('../controllers/auth.controller');

const userVerification = require('../middleware/auth.middleware');

const authRouter = express.Router();

// POST /api/auth/register
authRouter.post("/register", registerUser);

// POST /api/auth/login
authRouter.post("/login", loginUser);

// GET /api/auth/get-me
authRouter.get("/get-me", userVerification, getMe)

module.exports = authRouter;
