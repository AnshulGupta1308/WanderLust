const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapasync.js");
const User=require("../models/user.js");
const passport=require("passport");

const {saveUrl}=require("../middleware.js");

const userController=require("../controllers/user.js")
router
.route("/signup")
.get( userController.renderSignupForm)
 .post(userController.signup)

 router
 .route("/login")
 .get(userController.renderLoginForm)
 .post( saveUrl,passport.authenticate("local",{
    failureRedirect:"/login",
    failureFlash:true
}) ,
userController.login)

router.get("/logout",userController.logout)

module.exports=router;