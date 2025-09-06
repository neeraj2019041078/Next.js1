import Item from "../../../models/item";
import { connectDB } from "@/app/lib/mongodb";

export async function GET(req,{params}){
await connectDB();
const item=await Item.findById(params.id);
if(!item) return Response.json({error:"not found"},{status:404})
return Response.json(item);
}

export async function PUT(req,{params}){
    await connectDB();
    const newitem=await req.json();
    const updated=await Item.findByIdAndUpdate(params.id,newitem,{new:true})
    return Response.json(updated)
}
export async function DELETE(req,{params}){
    await connectDB();
    const deleteitem=await Item.findByIdAndDelete(params.id);
    if(!deleteitem) return Response.json({error:"Not found"},{status:404})
        return Response.json(deleteitem)
}