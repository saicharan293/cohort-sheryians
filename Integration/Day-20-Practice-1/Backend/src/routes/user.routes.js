const express = require('express');
const { getAllUsers } = require('../controllers/user.controller');

const userRouter = express.Router();

// GET /api/users
userRouter.get("/", getAllUsers);

module.exports = userRouter;