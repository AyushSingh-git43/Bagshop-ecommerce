const express = require("express");
const router = express.Router();
const {registerUser , loginUser,logoutUser} = require("../controllers/authcontroller"); 
const isLoggedIn = require("../middlewares/isLoggedIn");


 router.get('/',(req,res) => {
    res.render("index")
 })
 router.post("/register",registerUser);


 router.get("/login",(req,res) =>{
   res.render("login")
 })
 router.post("/login",loginUser);
 
 module.exports = router;

router.get("/logout",logoutUser)