import mongoose from "mongoose";

const productSchema = new  mongoose.Schema({
    name : {type :String , required : true , trim : true} ,
    category : {type : String , enum : ["Pastry" , "Smoothie" , "Cake"] , required : true},
    price : {type : Number , required : true , min : 0},
    stock : { type : Number , default : 0 , min : 0 , required : true},
    isAvailable : {type : Boolean , required : true , default : true}
}, {timestamps : true});    

const Product = mongoose.model("Product" , productSchema);
export default Product ;