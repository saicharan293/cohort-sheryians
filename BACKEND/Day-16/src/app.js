const express = require('express');
const cookieParser = require('cookie-parser');
const authRoute = require('../routes/user.routes');
const postRouter = require('../../Day-15/routes/post.routes');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoute)
app.use("/api/posts", postRouter)

module.exports = app;