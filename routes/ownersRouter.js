const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");
const productModel = require("../models/product-model");
const isLoggedIn = require("../middlewares/isLoggedIn");
const upload = require("../config/multer-config");

router.get("/", (req, res) => {
  res.send("owner router is working");
});

if (process.env.NODE_ENV === "development") {
  router.post("/create", async (req, res) => {
    try {
      const owners = await ownerModel.find();

      if (owners.length > 0) {
        return res.status(403).send("identity invalid");
      }

      const { userName, email, password } = req.body;
      const createdOwner = await ownerModel.create({
        userName,
        email,
        password,
      });

      return res.send(createdOwner);
    } catch (err) {
      console.error(err);
      return res.status(500).send(`Owner creation failed: ${err.message}`);
    }
  });
}

router.get("/admin", isLoggedIn, (req, res) => {
  const success = req.flash("success");
  const error = req.flash("error");
  return res.render("createProduct", { success, error });
});

router.post("/createProduct", isLoggedIn, upload.single("image"), async (req, res) => {
  try {
    const { name, price, discount } = req.body;

    if (!req.file) {
      req.flash("error", "Please upload a product image.");
      return res.redirect("/owners/admin");
    }

    await productModel.create({
      image: req.file.buffer,
      name,
      price,
      discount: discount || 0,
    });

    req.flash("success", "Product created successfully!");
    return res.redirect("/shop/shop");
  } catch (err) {
    console.error(err);
    req.flash("error", `Admin product creation failed: ${err.message}`);
    return res.redirect("/owners/admin");
  }
});

module.exports = router;