const mongoose = require("mongoose");
const config = require("./config");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      config.database.uri,
      config.database.options
    );
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    if (config.isDevelopment) {
      console.log("🔧 Running in development mode");
    }
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};
