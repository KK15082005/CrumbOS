import mongoose from "mongoose"; 

const SequenceSchema = new mongoose.Schema({
    _id : {type : String , default : "Bill"},
    tokenNo : {type : Number , required : true , min : 0 , default : ()=> "00"}
});

const Sequence= mongoose.model("Sequence" , SequenceSchema);
export default Sequence;