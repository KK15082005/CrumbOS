import express from "express" ;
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


app.listen(port, ()=>{
    console.log(`SERVER RUNNING ON PORT ${port}`)
});