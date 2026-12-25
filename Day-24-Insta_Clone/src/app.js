const express = require("express")
const cookieParser = require("cookie-parser");
const authRouter = require("../src/routes/auth.routes")
const postRouter = require("../src/routes/post.routes")

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)  // ine connects your authentication router to your main Express application. For every request that starts with /api/auth, check the routes defined inside authRouter. /api/auth" -This is the base path or common URL prefix for all routes inside authRouter
app.use("/api/posts", postRouter)


module.exports = app