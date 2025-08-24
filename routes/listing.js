const express=require("express");
const router=express.Router({mergeParams:true});
const Listing=require("../models/listing.js");
const wrapAsync=require("../utils/wrapasync.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");
const listingController=require("../controllers/listing.js")
const multer=require("multer");
const {storage,cloudinary}=require("../cloudConfig.js")
const upload=multer({storage});


router
.route("/")
.get( wrapAsync(listingController.index)) // Index Route
.post(isLoggedIn,upload.single("listing[image]"),validateListing, wrapAsync(listingController.postListing)); //  Create route(Post)
  

// Create Route(Get form)
router.get("/new",isLoggedIn,listingController.renderNewForm)


router
.route("/:id")
.get(wrapAsync(listingController.showListing))  // Show route 
.patch(isLoggedIn,isOwner,upload.single("listing[image]"), validateListing,wrapAsync(listingController.updateListing)) // Update route(patch)
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing)); // Destroy route

// Update Route(Get Form)
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));

module.exports=router;