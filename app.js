const express = require("express")
const app = express();
const path = require("path");
const cookieParser = require("cookie-parser");
const db = require("./config/mongoose-connection")
const ownersRouter = require("./routes/ownersRouter")
const usersRouter = require("./routes/usersRouter")
const productRouter = require("./routes/productRouter")

require("dotenv").config();

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());
app.use(cookieParser());

 app.use("/owners",ownersRouter);
 app.use("/users",usersRouter);
 app.use("/product",productRouter)

app.listen(3000,()=>{
    console.log("server running on port 3000")
})