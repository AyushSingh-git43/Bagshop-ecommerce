const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");
const productModel = require("../models/product-model")
const isLoggedIn = require("../middlewares/isLoggedIn");
const upload = require("../config/multer-config")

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

router.get("/admin",(req,res) =>{
  res.render("createProduct")
})
 router.post("/createProduct", isLoggedIn, upload.single("image"), async (req, res) => {
  try {
    const { name, price, discount } = req.body;

     await productModel.create({
      image: req.file?.buffer,
      name,
      price,
      discount,
    });
     req.flash("success", "Product created successfully!");
    
    return res.redirect("/owners/admin");
  
  } catch (err) {
    console.error(err);
    return res.status(500).send(`Admin product creation failed: ${err.message}`);
  }
});

module.exports = router;