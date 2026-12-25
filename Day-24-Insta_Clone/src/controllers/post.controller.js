const { toFile } = require("@imagekit/nodejs")
const postModel = require("../models/post.model")
const  ImageKit = require("@imagekit/nodejs")
const jwt = require("jsonwebtoken")

const imagekit = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY   
})

async function createPostController(req, res) {
    console.log(req.body, req.file)

    const token = req.cookies.token // user has to send an token while making an request 

    // if no token is found then return this message 
    if(!token){
        return res.status(401).json({
            message: "Unauthorised access. Please login"
        })
    }

    // if token is found then we've verify it 
    let decoded = null
try {
     const decoded = jwt.verify(token, process.env.JWT_SECRET)
} catch (error) {
    return res.status(401).json({
        message : "Unauthorised access 🚫"
    })
}
    const file = await imagekit.files.upload({
        file : await toFile(Buffer.from(req.file.buffer), 'file'),
        fileName : "test",
        folder: "Insta_clone_posts"  // can also created nested folder just add slash after posts
    })

    const post = await postModel.create({
        caption : req.body.caption,
        imgUrl : file.url,
        user : decoded.id    // we verify the token and rcvd the id we'll same send it here to let the server know this one is the user 
    })

    res.status(201).json({
        message: "Post created successfully",
        post  // to see the data sent from frontend 
    })
}

async function getPostControllers(req, res) {
   const token = req.cookies.token  // to check which user has made the request

   if(!token){
    return res.status(401).json({
        message : "Unauthorised user 🚫"
    })
  }
    let decoded = null // as decoded is block scoped we need to declare it outside 
    try {
    decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (error) {
        return res.status(401).json({
            message : "Invlid token"
        })
    }

    const userId = decoded.id //show the Id that we received from the token and saved in userId variable 

    const posts = await postModel.find({
        user : userId  // show all posts from the Id that we've received from the token
    })

    res.status(200).json({
        message : "Posts fetched successfully",
        posts
    })
}

async function getPostDetailsController(req, res){
  const token = req.cookies.token
     
  if(!token){
    return res.status(401).json({
        message : "Unauthorised user 🚫"
    })
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET)
  } catch (error) {
    return res.status(401).json({
        message : "Invalid Token"
    })
  }

  const userId = decoded.id  // will receive the id- the user who made the request
  const postId = req.params.postId  // to check which post user wants to see

  const post = await postModel.findById(postId)

  if(!post){
    return res.status(404).json({
        message : "Post not found"
    })
  }

  const isValidUser = post.user.toString() === userId // converted object Id into string as userId is already saved in string

  if(!isValidUser){
    return res.status(403).json({
        message : "Forbidden Content"
    })
  }

  return res.status(200).json({
    message : "Post fetched successfully",
    post
  })
}

module.exports = {
    createPostController,
    getPostControllers,
    getPostDetailsController
}