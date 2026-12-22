const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name : String,
    email : {
        type: String,
        unique : [ true, "With this email address user is already exists" ]
    },
    password : String,
    age : Number
})

const userModel = mongoose.model("users", userSchema)   //to perform the ops on user 

module.exports = userModel