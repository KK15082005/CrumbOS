import "dotenv/config";
import express from "express" ;
import db_connect from "./db.js"; 
import Product from "./Product.js";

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
