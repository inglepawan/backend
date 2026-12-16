const mongoose = require("mongoose")

async function connectToDb() {
    const uri = process.env.MONGO_URI

    if (!uri) {
        throw new Error("MONGO_URI is not set")
    }

    await mongoose.connect(uri)
    console.log("Connected to DB")
}

module.exports = connectToDb