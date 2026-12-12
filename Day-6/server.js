require("dotenv").config()

const app = require("./src/app")
const mongoose = require("mongoose")

async function startServer() {
    const mongoUri = process.env.MONGO_URI
    if (!mongoUri) {
        throw new Error("MONGO_URI environment variable is required")
    }

    await mongoose.connect(mongoUri)
    console.log("Connected to Database")
    app.listen(3000, () => {
        console.log("server is running")
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error.name)
    process.exitCode = 1
})
