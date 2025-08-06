const jwt = require("jsonwebtoken");
const config = require("../config/config");

const auth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    const decoded = jwt.verify(token, config.jwt.secret);
    // ... rest of your auth logic
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};
