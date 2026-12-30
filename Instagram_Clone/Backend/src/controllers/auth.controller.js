const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");

async function registerController (req, res) {
  const { username, email, password, profile_img, bio } = req.body; // object destructuring, automatically extracts all five properties from req.body and creates separate variables

  //   const isUserExistsByEmail = await userModel.findOne({ email });

  //   if (isUserExistsByEmail) {
  //     return res.status(409).json({
  //       message: "User already exisit with this email",
  //     });
  //   }

  //   const isUserExistsByUsername = await userModel.findOne({ username });

  //   if (isUserExistsByUsername) {
  //     return res.status(409).json({
  //       message: "Username already exists",
  //     });
  //   }

  //    OR

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExists) {
    return res.status(409).json({
      message:
        isUserAlreadyExists.email === email
          ? "Email already exists"
          : "Username already exists",
    });
  }

  const hash = await bcrypt.hash(password, 10)

  const user = await userModel.create({
    username,
    email,
    password: hash,
    bio,
    profile_img,
  });

  // it must be user's data only
  // it should be unique
  const token = jwt.sign(
    {
      id: user._id,
      username : user.username
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  // never add password in the response, we never share password to frontend
  res.status(201).json({
    message: "User registered successfully",
    user: {
      email: user.email,
      username: user.username,
      bio: user.bio,
      profile_img: user.profile_img,
    },
  });
}

async function loginCOntroller(req, res)  {
  const { username, email, password } = req.body;

  const user = await userModel.findOne({
    $or: [
      //its array of an OR condn if one of the condn is fulfilled will show the results
      {
        // condn 1
        username: username,
      },
      {
        // condn 2
        email: email,
      },
    ],
  });

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password)

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Invalid Password. Kindly enter the correct password",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      username : user.username,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "User logged in successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profile_img: user.profile_img,
    },
  });
}

async function getMeController(req, res){
  const userId = req.user.id

  const user = await userModel.findById(userId)

  res.status(200).json({
    user : {
      username : user.username,
      email : user.email,
      bio : user.bio,
      profile_img : user.profile_img
    }
  })
}

module.exports = {
    registerController,
    loginCOntroller,
    getMeController
}