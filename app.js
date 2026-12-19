const express = require("express")
const app = express();
const path = require("path");
const cookieParser = require("cookie-parser");

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());
app.use(cookieParser());
 
app.get("/",(req,res)=>{
    res.send("hello world")
})
app.listen(3000,()=>{
    console.log("server running on port 3000")
})