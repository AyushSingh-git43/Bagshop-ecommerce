const express = require("express");
const userModel = require("../models/user-model")
const router = express.Router();
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")



 router.get('/',(req,res) => {
    res.render("index")
 })
 router.post("/register",async(req,res) => {
   try{
      let {userName,email,password}= req.body;
      if(!userName || !email || !password){
         return res.status(400).send("All fields are required")
      }
      const existingUser = await userModel.findOne({email});
      if(existingUser){
         return res.status(409).send("user already exists")
      }

     const hashedPassword = await bcrypt.hash(password,10)

      const user = await userModel.create({
         userName,email,password:hashedPassword,
      })
         const token = jwt.sign({ id: user._id , email: user.email },"ayush",{
            expiresIn:"1d"
         })
         res.cookie("token",token)

      return res.status(200).send(user);

     }catch(err){
      console.error(err);
      return res.status(500).send("Faild to register user")

     }
 })
 
 module.exports = router;