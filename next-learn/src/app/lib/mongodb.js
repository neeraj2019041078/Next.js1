import mongoose from "mongoose";

const mongodb_uri=process.env.MONGO_URI;
let isconnected=false;
export async function connectDB(){
    if(isconnected) return;
    try{
        await mongoose.connect(mongodb_uri,{
            dbName:"nextdb"
        });
        isconnected=true;
        console.log("succesfully connected")

    }
    catch(err){
        console.log(err.message);
    }
}