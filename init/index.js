const mongoose=require("mongoose");
const Listing=require("../models/listing.js")
const initdata=require("./data.js")
main()
.then((res)=>{
    console.log("successfully connected to DB")
})
.catch(err=>console.log(err))

async function main( ) {
mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}
async function initDB() {
    await Listing.deleteMany({});
    initdata.data=initdata.data.map((obj)=>({...obj,owner:"67962813338137b4bdb63bec"})); //assign owner
    await Listing.insertMany(initdata.data);
}
initDB();