import fs from "fs";

//
const rawData = fs.readFileSync("./src/data/products.json", "utf8");
const products = JSON.parse(rawData);

const getProducts = (query) => {
  const filteredProducts = products.filter(
    (product) => product.category == query.category
  );
  return filteredProducts;
};

const getProductById = (id) => {
  const foundProduct = products.find((product) => product.id == id);
  return foundProduct;
};

const createProduct = (data) => {
  //create product

  products.push(data);
  fs.writeFileSync("./src/data/products.json", JSON.stringify(products));
};

export default { getProducts, getProductById, createProduct };
