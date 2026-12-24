const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    username : {
        type : String,
        unique : [true, "Username already exists"],
        required : [true, "Username is required"]
    },
    email :{
        type : String,
        unique : [true, "Email already exists"],
        required : [true, "Email is required"]
    },
    password: {
        type : String,
        required : [true, "Password is required"]
    },
    bio : String,
    profile_img : {
        type : String,
        default : "https://ik.imagekit.io/pawan2027/default_user.jpeg"
    }
})


const userModel = mongoose.model("users", userSchema)  // users - collection name, we created an model to perform CRUD ops


module.exports = userModel