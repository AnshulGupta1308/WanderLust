const mongoose=require("mongoose");
const { type } = require("../schema");
const { date } = require("joi");
const Schema=mongoose.Schema;
const reviewSchema= Schema({
    comment:String,
    rating:{
        type:String,
        min:1,
        max:5
    },
    createdat:{
        type:Date,
        default:Date.now()
    },
    author:{
        type:Schema.Types.ObjectId,
        ref:"User"
    }
})

module.exports=mongoose.model("Review",reviewSchema);