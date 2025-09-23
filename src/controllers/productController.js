import productServices from "../services/productServices.js";
// import Product from "../models/Product.js"

const createProduct = async (req, res) => {
  try {
    const data = await productServices.createProduct(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export default {  createProduct };
