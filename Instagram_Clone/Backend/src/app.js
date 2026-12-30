const express = require("express")
const cookieParser = require("cookie-parser");
const cors = require("cors")


const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    credentials : true,
    origin : "http://localhost:5173"
}))

//require routes 
const authRouter = require("./routes/auth.routes")
const postRouter = require("./routes/post.routes")
const userRoutet = require("./routes/user.routes");
const userRouter = require("./routes/user.routes");

//using routes

app.use("/api/auth", authRouter)  // ine connects your authentication router to your main Express application. For every request that starts with /api/auth, check the routes defined inside authRouter. /api/auth" -This is the base path or common URL prefix for all routes inside authRouter
app.use("/api/posts", postRouter)
app.use("/api/users", userRouter)


module.exports = app