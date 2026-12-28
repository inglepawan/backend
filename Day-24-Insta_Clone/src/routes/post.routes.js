const express = require("express")
const postRouter = express.Router()
const postController = require("../controllers/post.controller")
const multer = require("multer")
const upload = multer({storage : multer.memoryStorage()})
const identifyUser = require("../middlewares/auth.middleware")

/**method - POST
 * API name - /api/posts
 */
postRouter.post("/", upload.single("imgUrl"), identifyUser ,postController.createPostController)  //middleware has been used here 

// GET - so see the posts 
// /api/posts/  [protected = authorised user can only access]

postRouter.get("/", identifyUser,  postController.getPostControllers) //middleware has been used here

//GET - api/posts/details/:postId
//return an detail about specific post with the ID, check whther the post belongs to the same user which has made the request

postRouter.get("/details/:postId", identifyUser, postController.getPostDetailsController)  //middleware has been used here

module.exports = postRouter