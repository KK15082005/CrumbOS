import "dotenv/config";
import express from "express" ;
import db_connect from "./db.js"; 
import Product from "./Product.js";
import Sequence from "./models/Sequence.js";
import Order from "./models/Order.js";


const app = express();
const port = 5000 ;
app.use(express.json());
const myLogger = function (req , res , next){
    console.log(req.method , req.url);
    next();
}
app.use(myLogger);
app.get("/" , (req , res)=>{
    res.send("Hello Kamaljeet Kaur ! CrumbOS working properly ! ");
});

app.get("/health" , (req , res)=>{
    res.status(200).json({
        ok : true ,
        service : "CrumbOS",
        timestamp : Date.now()
    });
})
try{
    await(db_connect());
    console.log("Database Connected !");
    app.listen(port, ()=>{
        console.log(`SERVER RUNNING ON PORT ${port}`)
    });
}catch(err){
    console.log(err);
    process.exit(1);
}
app.post("/api/orders" , async(req , res)=>{
    const {channel , customerName ,productId , qty} = req.body;
    try{
        
        if (!channel || !productId || !qty || qty < 1) {
            return res.status(400).json({ error: "channel, productId, and qty >= 1 are required" });
        }
        const product = await Product.findOneAndUpdate(
            { _id: productId, stock: { $gte: qty } },
            { $inc: { stock: -qty } },
            { new: true }
        );
        if (!product) {
        return res.status(409).json({ error: "Product not found or insufficient stock" });
        }
        const totalBill = product.price * qty;
        const seqDoc = await Sequence.findByIdAndUpdate(
            "bill",
            { $inc: { tokenNo: 1 } },
            { new: true, upsert: true }
        );
        const ordered = await Order.create({
            channel,
            customerName,
            items: [
                {
                productId: product._id,
                itemName: product.name,
                qty,
                price: product.price,
                lineTotal: totalBill
                }
            ],
            totalBill,
            balanceDue: totalBill,
            tokenNo: seqDoc.tokenNo
            });
        return res.status(201).json({ordered});
    }catch(err){
        if(err.name ==="CastError" || err.name ==="ValidationError"){
            return res.status(400).json({
                error : "Error 400"
            });
        }
        return res.status(500).json({
            message : err.message,
        })
    }
});
app.post("/api/menue" , async(req , res)=>{
    try{
        const created = await Product.create(req.body);
        return res.status(201).json({created});
    }catch(err){
        if(err.name === "ValidationError"){
            return res.status(400).json({
                error : err.message
            })
        }
        return res.status(500).json({
            message : "Internal Server Error!"
        })
    }
});
app.get("/api/menue/:id" , async(req, res)=>{
    try{
        const item = await Product.findById(req.params.id).lean();
        if(!item){
            return res.status(404).json({
                message : "ITEM NOT FOUND ! "
            });
        }
        return res.status(200).json({
           item
        })
    }catch(err){
        if(err.name === "CastError"){
            return res.status(400).json({
                error : "Invalid id"
            });
        }
        return res.status(500).json({
            message : "Internal Server Error"
        });
    }
})
