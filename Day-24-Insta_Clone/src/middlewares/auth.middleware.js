const jwt = require("jsonwebtoken")

async function identifyUser(req, res, next){
      const token = req.cookies.token; // user has to send an token while making an request

  // if no token is found then return this message
  if (!token) {
    return res.status(401).json({
      message: "Unauthorised access. Please login",
    });
  }

  // if token is found then we've verify it
  let decoded = null;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorised access 🚫",
    });
  }

  req.user = decoded;

  next();
}

module.exports = identifyUser