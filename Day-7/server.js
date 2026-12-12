require("dotenv").config()

const app = require("./src/app")
const connectToDb = require("./src/config/database")

async function startServer() {
    await connectToDb()
    app.listen(3000, () => {
        console.log("Server is running on port 3000")
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error.name)
    process.exitCode = 1
})