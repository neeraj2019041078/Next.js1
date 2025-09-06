import mongoose from "mongoose";
const itemSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    }
    ,
    item:{
        type:Number,
        default:1
    }
})

const Item=mongoose.models.Item || mongoose.model("Item",itemSchema);
export default Item;