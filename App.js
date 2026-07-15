
let express = require("express");
let router=require("./routes/route");
let emp_route=require("./routes/emp_route");


let cors  = require("cors")

let mongoose = require("./database/db");

let app =express();
app.use((req, res ,next)=>{
    console.log("HTTP: "+req.method,req.url);
    next();
})
app.use(cors())

app.use(express.json())

app.use("/",router)

app.use("/",emp_route)

app.listen(3000,()=>{
console.log("port:3000 is working");
})



