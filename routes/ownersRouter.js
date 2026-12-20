const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model")

router.get("/", (req, res) => {
  res.send("owner router is working");
});
if(process.env.NODE_ENV === "development"){
  router.post("/create",async(req,res) => {
    let owners = await ownerModel.find();

    if(owners.length > 0){
      return res.status(403).send("identity invailed")

    }else{
     let {userName,email,password}= req.body;
      const createdOwner = await ownerModel.create({
        userName,
        email,
        password
      })
      res.send(createdOwner)
    }
    
  })
}

module.exports = router;