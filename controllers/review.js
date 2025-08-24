const Listing=require("../models/listing.js");
const Review=require("../models/review.js");
module.exports.createReview=async(req,res)=>{
    let {id}=req.params;
    let list= await Listing.findById(req.params.id);
    let newReview= new  Review(req.body.review);
    newReview.author=req.user._id;
    list.reviews.push(newReview);
    await newReview.save();
    await list.save();
    console.log("review saved ");
    req.flash("success","new review added successfully");
    res.redirect(`/listings/${id}`);
    

}

module.exports.destroyReview=async(req,res)=>{
    let{id,reviewId}=req.params;
    let list=await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}}); // to delete a review  in listng reviews(array) also
    let review=await Review.findByIdAndDelete(reviewId);
    req.flash("success","  review deleted successfully");
    res.redirect(`/listings/${id}`);
    }