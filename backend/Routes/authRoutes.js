const express = require("express");
const { Register, otpVerify } = require("../Controller/authController");
const router = express.Router();
const passport = require("passport");
const jwt = require("jsonwebtoken");
const config = require("../config/config");

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const token = jwt.sign({ id: req.user._id }, config.jwt_secret, {
      expiresIn: "1d",
    });
    res.json({
      message: "Login Successful",
      token,
      user: req.user,
    });
  }
);
router.post("/register", Register);
router.post("/verify-otp", otpVerify);

module.exports = router;
