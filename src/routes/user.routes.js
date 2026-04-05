const express = require("express");
const router = express.Router();

const { jwtAuthMiddleware } = require("../middleware/jwt");
const {
  signUpController,
  loginController,
  getProfileController,
  updateProfileController,
} = require("../controller/userController");

// POST route to add a person
router.post("/signup", signUpController);

// Login Route
router.post("/login", loginController);

// Profile route
router.get("/profile", jwtAuthMiddleware, getProfileController);

// Put method to the update user
router.put("/profile/password", jwtAuthMiddleware, updateProfileController);

module.exports = router;
