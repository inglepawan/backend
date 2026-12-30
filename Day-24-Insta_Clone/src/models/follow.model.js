const mongoose = require("mongoose");

const followSchema = new mongoose.Schema(
  {
    follower: {
      type: String,
    },
    followee: {
      type: String,
    },
    // status: {
    //   type: String,
    //   default: pending,
    //   enum: {
    //     values: ["pending", "accepted", "rejected"],
    //     message: "Status can onle be pending, accepted or rejected",
    //   },
    // },  // feature addition is pending
  },
  {
    timestamps: true,
  },
);

followSchema.index({ follower: 1, followee: 1 }, { unique: true }); //the followee & follower can only follow each other at once and they shoudl be unique

const followModel = new mongoose.model("follow", followSchema);

module.exports = followModel;
