import mongoose from "mongoose" ;
import crypto from "crypto";
const itemsOrderedSchema = new mongoose.Schema({
    productId : {type : mongoose.Schema.Types.ObjectId , ref : "Product" , required : true },
    itemName : {type : String , required : true },
    qty : {type: Number , required : true , min : 1},
    price : {type : Number , required : true , min : 0},
    lineTotal : {type : Number , required : true , min : 0}
}, {_id : false});

const paySchema = new mongoose.Schema({
    amount : {type :Number , required : true , min:1},
    mode : {type : String , enum : ["DIGITAL" , "CASH" , "CARD" ] , required : true },
    paidAt : {type : Date , default : Date.now},
}, {timestamps : true})
const OrderSchema = new mongoose.Schema({
    orderId : {type : String , required : true , uppercase : true ,unique : true , default : ()=>"ORD-" + crypto.randomBytes(4).toString("hex") },
    customerName : {type : String , required : true , default : "Walk-In-Customer"},
    items : {type : [itemsOrderedSchema] , required : true} ,
    totalBill : {type : Number , required : true , min: 0},
    payStatus : {type : String , enum : ["PENDING" , "PAID" , "PARTIAL"] , default : "PENDING" , required : true},
    payMode : {type : [paySchema] , default : []},
    amountPaid : {type : Number , required : true , default: 0},
    balanceDue : {type : Number , required : true , min :0},
    channel : {type: String , enum :["ONLINE" , "OFFLINE"], required : true },
    orderStatus : {type : String , enum :["PREPARING" , "PENDING" ,"READY", "COMPLETED" , "CANCELLED"] , required : true , default : "PENDING"},
    tokenNo : {type : Number , required : true , unique : true}
},{timestamps : true});

const Order = mongoose.model("Order" , OrderSchema);
export default Order ;