const Listing=require("../models/listing.js");




module.exports.index=async (req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
};
module.exports.renderNewForm=(req,res)=>{
    res.render("listings/new.ejs")
}
module.exports.postListing=async (req,res)=>{

    // -----------------------------------------------------
    //  let result=listingSchema.validate(req.body);
    //  console.log(result);
    //  if(result.error){
    //     throw new ExpressError(400,result.error)    //check this 
    //  }
    //  ------------------------------------------------------------
    let list= new Listing(req.body.listing); //more easy approach listing=object
    list.owner=req.user._id; 
    let url=req.file.path;
    let filename=req.file.filename;
    list.image={url,filename} 
    let t=await list.save();
    console.log(t);
    req.flash("success","new list added successfully");
    res.redirect("/listings")
    // ----------------------------------
    //  let{title,description,price,location,country}=req.body;
    //  let list=new Listing({
    //     title:title,
    //     description:description,
    //     price:price,
    //     location:location,
    //     country:country,
    //  })
    //  list.save()
    //  .then(()=>console.log("Data saved"))
    //  .catch((err)=>console.log(err))
    //  res.redirect("/listings")
    // ------------------------------------------------------------------
}

module.exports.showListing= async (req,res)=>{
    let {id}=req.params;
    let list=await Listing.findById(id)
    .populate({path:"reviews",
        populate:{
            path:"author"           //populate nesting(to display author of review writer)
        }
    })
    .populate("owner");
       if(!list){
              req.flash("error","the list not exists ");
              res.redirect(`/listings`) ;
          }
    res.render("listings/show.ejs",{list}) 
    
};
module.exports.renderEditForm=async (req,res)=>{
    let {id}=req.params;
    let list=await Listing.findById(id);
   
    if(!list){
        req.flash("error","the list not exists ");
        res.redirect(`/listings`) ;
    }
     let originalImage=list.image.url;
     originalImage=originalImage.replace("/upload","/upload/h_250,w_250")

    res.render("listings/edit.ejs",{list,id,originalImage})
};
module.exports.updateListing=async (req,res)=>{

    let {id}=req.params;
  
    
    let list=await Listing.findByIdAndUpdate(id,{...req.body.listing},{runValidators:true});
    if(typeof req.file!=="undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        list.image={url,filename} 
        await list.save();

    }
    if(!list){
        req.flash("error","The List not exists ");
        res.redirect("/listings");
    }
    req.flash("success","The List edited successfully");
    res.redirect(`/listings/${id}`);
    // -----------------------------------------------------------
    // let{title,description,price,location,country}=req.body;
    // let list=await Listing.findByIdAndUpdate(id,{
    //     title:title,
    //     description:description,
    //     price:price,
    //     location:location,
    //     country:country,
    //  },{runValidators:true});
    //  res.redirect("/listings");
    // ----------------------------------------------------------
};

module.exports.destroyListing=async (req,res)=>{
    let {id}=req.params;
    let list=await Listing.findByIdAndDelete(id);
    if(!list){
        req.flash("error","The List not exists ");
        res.redirect("/listings") ;
    }
    req.flash("success","The  List deleted successfully");
    res.redirect("/listings");
}