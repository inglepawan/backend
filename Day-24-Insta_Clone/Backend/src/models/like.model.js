const mongoose = require("mongoose");

const likeSchema = new mongoose.Schema(
  {
    post: {
      type: mongoose.Schema.Types.ObjectId, //tells Mongoose to store a document ID in that field
      ref: "posts",
      required: [true, "post id is required for creating a like"],
    },
    user: {
      type: String,
      required: [true, "username is required for creating a like"],
    },
  },
  {
    timestamps: true,  //Whenever a new document is created, automatically record when it was created and when it was last updated
  });

likeSchema.index({ post : 1, user : 1}, { unique : true })  //used to prevent the same user from liking the same post more than once


const likeModel = mongoose.model("likes", likeSchema)

module.exports = likeModel