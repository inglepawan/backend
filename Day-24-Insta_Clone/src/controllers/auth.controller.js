const userModel = require("../models/user.model");
const crypto = require("crypto");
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

  const hash = crypto.createHash("sha256").update(password).digest("hex"); // Create a hashing process using the SHA-256 algorithm. SHA-256 stands for Secure Hash Algorithm 256-bit. It is a cryptographic hashing algorithm that generates a fixed-length hash of 256 bits. The digest() method generates the final hash. Hex stands for hexadecimal representation.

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

  const hash = crypto.createHash("sha256").update(password).digest("hex");

  const isPasswordValid = hash == user.password;

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Invalid Password. Kindly enter the correct password",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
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

module.exports = {
    registerController,
    loginCOntroller
}