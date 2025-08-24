const mongoose=require("mongoose");
const Review=require("./review");
const User=require("./user");
const Schema=mongoose.Schema;
const listingSchema=Schema({
    title:{
        type:String,
    },
    description:{
        type:String,
    },
    image:{
       url:String,
       filename:String,
        
    },
    price:{
        type:Number,
    },
    location:{
        type:String,
    },
    country:{
        type:String,
    },
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review"
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    }
});

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        console.log("post middleware working");
        await Review.deleteMany({_id:{$in:listing.reviews}})  // when we delete a complete list then whole reviews inside it wil be deleted
    }
})
const Listing=mongoose.model("Listing",listingSchema)
module.exports=Listing;