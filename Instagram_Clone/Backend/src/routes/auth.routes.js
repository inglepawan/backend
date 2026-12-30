const express = require("express");
const authController = require("../controllers/auth.controller")

const authRouter = express.Router(); //This line creates a separate router that allows you to manage authentication-related API routes independently

//POST = /api/auth/register
authRouter.post("/register",authController.registerController );

authRouter.post("/login",authController.loginCOntroller );

module.exports = authRouter;
