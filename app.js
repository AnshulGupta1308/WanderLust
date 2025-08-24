if(process.env.NODE_ENV!="production"){
    require("dotenv").config();
}


const express=require("express");
const app =express();
const mongoose=require("mongoose");
const Listing=require("./models/listing.js");
const Review=require("./models/review.js");
const path=require("path");
const methodOverride = require('method-override');
const ejsMate=require("ejs-mate");
const wrapAsync=require("./utils/wrapasync.js");
const ExpressError=require("./utils/expresserror.js");
const {listingSchema,reviewSchema}=require("./schema.js")
  //confusion why write  {listingSchema} not listingSchema simply  check with hoppscotch(currently validate  for post route)

const listingRouter=require("./routes/listing.js")
const reviewRouter=require("./routes/review.js")
const cookieParser=require("cookie-parser");
const session=require("express-session");
const flash=require("connect-flash");

const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");

const userRouter=require("./routes/user.js");



const sessionOptions={
    secret:"mysupersecretstring",
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true
    }
}
app.use(cookieParser("secretcode"));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride('_method'));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"public")));

app.use(session(sessionOptions))
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

let dbUrl=process.env.ATLASDB_URL
let mongoUrl="mongodb://127.0.0.1:27017/wanderlust"
main()
.then((res)=>{
    console.log("successfully connected to DB")
})
.catch(err=>console.log(err))

async function main( ) {
mongoose.connect( mongoUrl);
}

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    
    next();
})

app.get("/user",async(req,res)=>{
    let fakeUser=new User({
        email:"abc@gmail.com",
        username:"delta"
    })
    let newUser=await User.register(fakeUser,"qwerty")
    res.send(newUser);
})

app.use("/listings",listingRouter);

app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter)


 

 
 
 


app.all("*",(req,res,next)=>{
    next(new ExpressError(404,"Page not found"))
})

app.use((err,req,res,next)=>{
     let{status=500,message="something went wrong "}= err;
     console.log(err);
     
     res.status(status).render("listings/error.ejs",{err})
})

app.listen(8080,()=>{
    console.log(`server is listening at port 8080`);
})
// --------------------------------------------------------------
// app.get("/test",async (req,res)=>{
//     let  list1=new Listing({
//         title:"Ramada Palace",
//         description:"A very good hotel to stay",
//         price:1200,
//         location:"Behind Sky Tower,Aligarh,U.P.",
//         coutry:"India"
//     })
//     await list1.save()
//     res.send("DB saved")
    
// })
// --------------------------------------------------------