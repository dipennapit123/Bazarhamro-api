
import Product from "../models/Product.js";

//

const createProduct = async (data) => {
  //create product
  const createdProduct = await Product.create(data);
  return createdProduct;
};

export default {  createProduct };
