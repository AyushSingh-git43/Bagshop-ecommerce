const express = require("express");
const router = express.Router();
const productModel = require("../models/product-model");

router.get("/", async (req, res) => {
  try {
    const products = await productModel.find();
    return res.render("products", { products });
  } catch (err) {
    console.error(err);
    return res.status(500).send("Failed to load products");
  }
});

module.exports = router;