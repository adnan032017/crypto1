require("dotenv").config();
const express = require("express");
const cors = require("cors");
const config = require("./config/config");

const app = express();

// CORS configuration using config
app.use(
  cors({
    origin: config.server.corsOrigin,
    credentials: true,
  })
);

// Start server
app.listen(config.server.port, () => {
  console.log(`🚀 Server running on port ${config.server.port}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
  console.log(`🔗 Frontend URL: ${config.server.corsOrigin}`);
});
