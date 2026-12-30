const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    captio : {
        type : String,
        default : ""
    },
    imgUrl : {
        type : String,
        required : [true, "imgUrl is required to create an post"]
    },
    user : {
        ref : "users",   // name of the collection of same DB
        type : mongoose.Schema.Types.ObjectId,
        required : [ true, "user ID is required to create an post"]
    }
})

const postModel = mongoose.model("posts", postSchema)

module.exports = postModel