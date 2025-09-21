import dotenv from "dotenv";

dotenv.config(); 
const config = {
  name: process.env.NAME || "",
  version: process.env.VERSION || "0.0.1",
  port: process.env.PORT || 5000,
};

export default config;
