

import mongoose from "mongoose";
import config from "../config.js";  // ✅ import your DB_URI directly

const dbConnect = async () => {
  if (mongoose.connection.readyState >= 1) return;

  try {
    await mongoose.connect(config.DB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected:", DB_URI);
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
  }
};

export default dbConnect;
