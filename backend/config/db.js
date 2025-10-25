const mongoose = require("mongoose");
const config = require("./config");

const connectDB = () => {
  try {
    mongoose.connect(config.connection_uri);
    console.log("Mongodb Connected");
  } catch (error) {
    console.error("Connection Failed:", error.message);
    process.exit(1);
  }
};
module.exports = connectDB;
