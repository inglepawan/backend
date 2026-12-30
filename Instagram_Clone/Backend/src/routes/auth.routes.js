const express = require("express");
const authController = require("../controllers/auth.controller")
const identifyUser = require("../middlewares/auth.middleware")

const authRouter = express.Router(); //This line creates a separate router that allows you to manage authentication-related API routes independently

//POST = /api/auth/register
authRouter.post("/register",authController.registerController );
//login
authRouter.post("/login",authController.loginCOntroller );
//get the current logged in user's details
authRouter.get("/get-me",identifyUser, authController.getMeController)

module.exports = authRouter;
