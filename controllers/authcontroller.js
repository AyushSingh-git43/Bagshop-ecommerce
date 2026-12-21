const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");
const {generateToken} = require("../utils/generateToken")
const userModel = require("../models/user-model");
const isLoggedIn = require("../middlewares/isLoggedIn");


//User register//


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

      // User login//


    module.exports.loginUser = async(req,res)=>{
      try{
         let {email,password} = req.body;
         const user = await userModel.findOne({email});
         if(!user){
            return res.status(500).send("user not exist || you have to create account first")
         }
         const isMatch = await  bcrypt.compare(password , user.password)
            
            if(!isMatch){
               return res.status(409).send("Invalid password")
            }
            const token = generateToken(user);
            res.cookie("token",token, {
               httpOnly:true,
               sameSite:"lax"
            })
            return res.status(201).send("user loggedIn successfully ")
         
         
         }catch(err){
            res.send("login failed")

         }
      }


     // User logout//


      module.exports.logoutUser = async(req,res) => {
       try{

         res.clearCookie("token",
            {httpOnly:true,
              sameSite:"lax"
            });
         res.send("user logout successfully")

       }catch(err){
         return res.status(500).send(err.message)
       }
      }
    
