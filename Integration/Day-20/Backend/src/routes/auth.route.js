const express = require('express');
const { register, login } = require('../controllers/auth.controller');

const authRouter = express.Router();

// POST /api/auth/register
authRouter.post("/register", register);

// POST /api/auth/login
authRouter.post("/login", login);

module.exports = authRouter;
