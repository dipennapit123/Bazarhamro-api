import dotenv from "dotenv";

dotenv.config();
dotenv.config();
const config = {
  name: process.env.NAME || "",
  version: process.env.VERSION || "0.0.1",
  port: process.env.PORT || 5000,
  mongoDBUrl: process.env.MONGODB_URL || "",
};

export default config;
