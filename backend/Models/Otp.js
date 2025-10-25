const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  otp: {
    type: String,
    require: true,
    unique: true,
  },
  email: {
    type: String,
    require: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  expiredAt: {
    type: Date,
    required: true,
  },
});
otpSchema.index({ expiredAt: 1 }, { expireAfterSeconds: 5000 });
module.exports = mongoose.model("Otp", otpSchema);
