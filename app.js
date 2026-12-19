const express = require("express")
const app = express();
const path = require("path");
const cookieParser = require("cookie-parser");
const db = require("./config/mongoose-connection")

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());
app.use(cookieParser());

 app.use("/owners",ownersRouter);
 app.use("/users",usersRouter);
 app.use("/products",productRouters)

app.listen(3000,()=>{
    console.log("server running on port 3000")
})