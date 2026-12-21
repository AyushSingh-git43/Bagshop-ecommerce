const express =  require("express");
const router = express.Router();
const isLoggedIn = require("../middlewares/isLoggedIn");

router.get("/",(req,res) =>{
    let error = req.flash("error")
    res.render("login",{error})
});
 
router.get("/shop",isLoggedIn,async(req,res)=>{
    res.render("shop")
})

module.exports = router;

