// import User from "@/app/fetchuser/page";
import Item from "../../models/item";
import { connectDB } from "@/app/lib/mongodb";

export async function GET(){
    await connectDB();
    const data=await Item.find();
    return Response.json(data);
}
export async function POST(request){
    await connectDB();
    const user=await request.json();
    const newuser=await Item.create(user)
    return Response.json(newuser)
}

