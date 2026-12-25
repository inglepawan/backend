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
     decoded = jwt.verify(token, process.env.JWT_SECRET)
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

module.exports = {
    createPostController
}