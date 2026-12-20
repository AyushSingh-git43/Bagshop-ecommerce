const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");
const {generateToken} = require("../utils/generateToken")
const userModel = require("../models/user-model")

module.exports.registerUser = async(req,res)=>{
    try{
         let{userName,email,password}= req.body;

      if(!userName || !email || !password){
         return res.status(500).send("you must have to fill all inputs")
      }

      const existingUser = await userModel.findOne({email});
      if(existingUser){
         return res.status(409).send("user already exist")
      }
       const salt = await bcrypt.genSalt(10);
       const hash = await bcrypt.hash(password,salt)

            const user = await userModel.create({
               userName,
               email,
               password:hash,
            })
            const token = generateToken(user)
            res.cookie("token",token,{
               httpOnly:true,
               sameSite:"lax",
            });

            return res.status(201).send("user created successfully")

   }catch(err){
      res.send(err.message || "Failed to register user")
   }
    }
