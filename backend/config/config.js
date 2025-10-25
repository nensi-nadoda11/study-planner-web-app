require("dotenv").config({ path: __dirname + "/../.env" });

const _config = {
  port: process.env.PORT,
  connection_uri: process.env.CONNECTION_URI,
  email_user: process.env.EMAIL_USER,
  email_pass: process.env.EMAIL_PASS,
  g_client_id: process.env.G_CLIENT_ID,
  g_client_secret: process.env.G_CLIENT_SECRET,
  jwt_secret: process.env.JWT_SECRET,
};

const config = Object.freeze(_config);
module.exports = config;
