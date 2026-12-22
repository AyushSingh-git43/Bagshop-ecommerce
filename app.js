  require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");
const cookieParser = require("cookie-parser");
const db = require("./config/mongoose-connection");
const ownersRouter = require("./routes/ownersRouter");
const usersRouter = require("./routes/usersRouter");
const productRouter = require("./routes/productRouter");
const flash = require("connect-flash");
const session = require("express-session")
const shop = require("./routes/index")


app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: process.env.EXPRESS_SESSION_SECRET || process.env.JWT_KEY || "change_me_dev_secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
    },
  })
);
app.use(flash())

 app.use("/owners",ownersRouter);
 app.use("/users",usersRouter);
 app.use("/product",productRouter);
 app.use("/shop",shop);

app.listen(3000,()=>{
    console.log("server running on port 3000")
})