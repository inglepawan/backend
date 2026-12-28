const { toFile } = require("@imagekit/nodejs");
const postModel = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function createPostController(req, res) {

  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "test",
    folder: "Insta_clone_posts", // can also created nested folder just add slash after posts
  });

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: req.user.id, // we verify the token and rcvd the id we'll same send it here to let the server know this one is the user (middleware)
  });

  res.status(201).json({
    message: "Post created successfully",
    post, // to see the data sent from frontend
  });
}

async function getPostControllers(req, res) {

  const userId = req.user.id //show the Id that we received from the token and saved in userId variable

  const posts = await postModel.find({
    user: userId, // show all posts from the Id that we've received from the token
  });

  res.status(200).json({
    message: "Posts fetched successfully",
    posts,
  });
}

async function getPostDetailsController(req, res) {

  const userId = req.user.id // will receive the id- the user who made the request
  const postId = req.params.postId; // to check which post user wants to see

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  const isValidUser = post.user.toString() === userId; // converted object Id into string as userId is already saved in string

  if (!isValidUser) {
    return res.status(403).json({
      message: "Forbidden Content",
    });
  }

  return res.status(200).json({
    message: "Post fetched successfully",
    post,
  });
}

module.exports = {
  createPostController,
  getPostControllers,
  getPostDetailsController,
};
