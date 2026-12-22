const express = require("express");
const router = express.Router();
const isLoggedIn = require("../middlewares/isLoggedIn");
const productModel = require("../models/product-model");
const userModel = require("../models/user-model");

router.get("/", (req, res) => {
  const error = req.flash("error");
  return res.render("login", { error });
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

// Add product to cart
router.get("/cart/add/:id", isLoggedIn, async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) {
      req.flash("error", "Product not found.");
      return res.redirect("/shop");
    }

    const user = await userModel.findById(req.user._id);
    if (!user) {
      req.flash("error", "User not found.");
      return res.redirect("/");
    }

    user.cart.push(product._id);
    await user.save();

    req.flash("success", "Added to cart.");
    return res.redirect("/cart");
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not add product to cart.");
    return res.redirect("/shop");
  }
});

// View cart
router.get("/cart", isLoggedIn, async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id).populate("cart");
    if (!user) {
      req.flash("error", "User not found.");
      return res.redirect("/");
    }

    // Filter out nulls in case a product was deleted after being added
    const cart = (user.cart || []).filter(Boolean);

    const totalMRP = cart.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
    const totalDiscount = cart.reduce((sum, item) => sum + (Number(item.discount) || 0), 0);
    const finalTotal = Math.max(0, totalMRP - totalDiscount);

    const success = req.flash("success");
    const error = req.flash("error");

    return res.render("cart", {
      cart,
      totalMRP,
      totalDiscount,
      finalTotal,
      success,
      error,
    });
  } catch (err) {
    console.error(err);
    req.flash("error", "Failed to load cart.");
    return res.redirect("/shop");
  }
});

// Remove one matching item from cart
router.get("/cart/remove/:id", isLoggedIn, async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id);
    if (!user) {
      req.flash("error", "User not found.");
      return res.redirect("/");
    }

    const index = user.cart.findIndex((itemId) => itemId?.toString() === req.params.id);
    if (index !== -1) {
      user.cart.splice(index, 1);
      await user.save();
      req.flash("success", "Removed from cart.");
    }

    return res.redirect("/cart");
  } catch (err) {
    console.error(err);
    req.flash("error", "Failed to remove item.");
    return res.redirect("/cart");
  }
});

// User profile
router.get("/profile", isLoggedIn, async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id).select("-password");
    if (!user) {
      req.flash("error", "User not found.");
      return res.redirect("/");
    }

    const success = req.flash("success");
    const error = req.flash("error");
    return res.render("profile", { user, success, error });
  } catch (err) {
    console.error(err);
    req.flash("error", "Failed to load profile.");
    return res.redirect("/shop");
  }
});
router.post("/profile", isLoggedIn, async (req, res) => {
  try {
    const userName = req.body.userName?.trim();
    const contactRaw = req.body.contact?.trim();

    if (!userName || userName.length < 3) {
      req.flash("error", "Username must be at least 3 characters.");
      return res.redirect("/profile");
    }

    const update = { userName };
    if (contactRaw) {
      const contactNum = Number(contactRaw);
      if (Number.isNaN(contactNum)) {
        req.flash("error", "Contact must be a valid number.");
        return res.redirect("/profile");
      }
      update.contact = contactNum;
    } else {
      update.contact = undefined;
    }

    await userModel.findByIdAndUpdate(req.user._id, update, { runValidators: true });
    req.flash("success", "Profile updated.");
    return res.redirect("/profile");
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not update profile.");
    return res.redirect("/profile");
  }
});

module.exports = router;