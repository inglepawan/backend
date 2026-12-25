const express = require("express")
const postRouter = express.Router()
const postController = require("../controllers/post.controller")
const multer = require("multer")
const upload = multer({storage : multer.memoryStorage()})

/**method - POST
 * API name - /api/posts
 */
postRouter.post("/", upload.single("imgUrl"),postController.createPostController)

// GET - so see the posts 
// /api/posts/  [protected = authorised user can only access]

postRouter.get("/", postController.getPostControllers)

//GET - api/posts/details/:postId
//return an detail about specific post with the ID, check whther the post belongs to the same user which has made the request

postRouter.get("/details/:postId", postController.getPostDetailsController)

module.exports = postRouter