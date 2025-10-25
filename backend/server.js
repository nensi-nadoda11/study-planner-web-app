const express = require("express");
const app = express();
const morgan = require("morgan");
const config = require("./config/config");
const authRoutes = require("./Routes/authRoutes");
const connectDB = require("./config/db.js");
const passport = require("passport");
const cors = require("cors");
require("./config/passport");

app.use(morgan("dev"));
app.use(express.json());
connectDB();
app.use(cors());
app.use(passport.initialize());

app.use("/api/auth", authRoutes);

const port = config.port;
app.listen(port, () => {
  console.log(`server running on http://localhost:${port}`);
});
