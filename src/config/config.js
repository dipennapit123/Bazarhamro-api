import dotenv from "dotenv";

dotenv.config();
const config = {
  name: process.env.NAME || "",
  version: process.env.VERSION || "0.0.1",
  port: process.env.PORT || 5000,
<<<<<<< HEAD
  mongoDBUrl: process.env.MONGODB_URL || "",
=======
  mongoDBUrl:process.env.MONGODB_URL || ""
>>>>>>> Database
};

export default config;
