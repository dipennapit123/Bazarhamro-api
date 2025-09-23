import express from "express";
import bodyParser from "body-parser";

import config from "./config/config.js";
import productRoutes from "./routes/productRoute.js";
<<<<<<< HEAD
import connectDB from "./config/database.js";

const app = express();
connectDB();
=======
import mongoose from "mongoose";
import connectDB from "./config/database.js";

const app = express();
connectDB()
>>>>>>> Database

app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.status(200).json({
    name: config.name,
    port: config.port,
    status: "OK",
    version: config.version,
  });
});

app.use("/products", productRoutes);

app.listen(config.port, () => {
  console.log(`Server running at port ${config.port}`);
});
