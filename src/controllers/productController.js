import productServices from "../services/productServices.js";

const getProducts = (req, res) => {
  const filteredProducts = productServices.getProducts(req.query);
  res.status(200).json(filteredProducts);
};

const getProductById = (req, res) => {
  const id = req.params.id;
  const product = productServices.getProductById(id);
  res.json(product);
};

const createProduct = (req, res) => {
  productServices.createProduct(req.body);
  res.status(200).json("Product created successfully");
};

export default { getProducts, getProductById, createProduct };
