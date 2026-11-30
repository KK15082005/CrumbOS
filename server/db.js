import "dotenv/config";
import mongoose from "mongoose";



export default async function db_connect(){
    const MONGO_URI = process.env.MONGO_URI;
    if(!MONGO_URI){
        throw new Error("Connection String Missing");
    }
    await mongoose.connect(MONGO_URI);
}
