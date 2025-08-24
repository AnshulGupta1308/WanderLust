const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapasync.js");
const Listing=require("../models/listing.js");
const Review=require("../models/review.js");
const{validateReview,isReviewAuthor,isLoggedIn}=require("../middleware.js");
const reviewController=require("../controllers/review.js");

// REview Model
// Post route 
router.post("/", isLoggedIn,validateReview,wrapAsync( reviewController.createReview))
// Delete review
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync( reviewController.destroyReview));
module.exports=router;  