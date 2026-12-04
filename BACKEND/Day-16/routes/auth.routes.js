
const express = require('express');
const { registerUser, loginUser } = require('../controllers/auth.controller');

const authRoute = express.Router();

// POST /api/auth/register
authRoute.post("/register", registerUser);

// POST /api/auth/login
authRoute.post("/login", loginUser);

module.exports = authRoute;