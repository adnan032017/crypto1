const jwt = require("jsonwebtoken");
const config = require("../config/config");

// Generate token
const token = jwt.sign(
  { userId: user._id },
  config.jwt.secret, // Use config instead of process.env
  { expiresIn: config.jwt.expiresIn }
);
