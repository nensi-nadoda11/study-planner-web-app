const User = require("../Models/User");
const bcrypt = require("bcrypt");
const generateOtp = require("../utils/generateOtp");
const sendMailOtp = require("../utils/sendEmail");
const Otp = require("../Models/Otp");

const Register = async (req, res) => {
  try {
    const { name, email, password, cpassword } = req.body;

    if (!name || !email || !password || !cpassword) {
      return res.status(404).json("Please Fill The Field");
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email))
      return res.status(400).json({ message: "Enter Correct Email" });

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;
    if (!passwordRegex.test(password))
      return res.status(400).json({
        message:
          "Password Must be 8 Character With Upper Case, Lower Case ,Number And Special Character",
      });
    const user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "Email Alreday in use" });

    if (password != cpassword)
      return res.status(400).json({ message: "Password Doesn't match" });

    const otp = generateOtp();
    const otpHash = await bcrypt.hash(otp, 10);
    await Otp.deleteMany({ email });
    await Otp.create({
      otp: otpHash,
      email,
      expiredAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    let emailStatus = "pending";

    try {
      await sendMailOtp(email, otp);
      emailStatus = "sent";
    } catch (error) {
      console.log("Otp sent Fail:", error.message);
      emailStatus = "Fail";
    }

    res.json({ message: "Register user After otp Verified..☺️" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
    console.error("Sever Error", error);
  }
};
const otpVerify = async (req, res) => {
  const { name, email, password, otp } = req.body;

  const findOtp = await Otp.findOne({ email });
  if (!findOtp)
    return res
      .status(400)
      .json({ message: "OTP expired , Please Resend it😊" });
  const match = await bcrypt.compare(otp, findOtp.otp);
  if (!match)
    return res.status(400).json({ message: "Please Enter Correct OTP🧐" });

  const hashpass = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashpass,
  });
  await user.save();
  res.status(200).json({ message: "Register😇" });
};
module.exports = { Register, otpVerify };
