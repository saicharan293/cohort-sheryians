const express = require('express');
const { register } = require('../controllers/auth.controller');

const authRouter = express.Router();

// POST /api/auth/register
authRouter.post("/register", register);

module.exports = authRouter;
