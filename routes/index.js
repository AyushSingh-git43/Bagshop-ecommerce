const express = require("express");
const router = express.Router();
const isLoggedIn = require("../middlewares/isLoggedIn");
const productModel = require("../models/product-model");

router.get("/", (req, res) => {
  let error = req.flash("error");
  res.render("login", { error });
});

router.get("/shop", isLoggedIn, async (req, res) => {
  try {
    const products = await productModel.find();
    const success = req.flash("success");
    return res.render("shop", { products, success });
  } catch (err) {
    console.error(err);
    req.flash("error", "Failed to load shop products.");
    return res.redirect("/");
  }
});
module.exports = router;