import products from "../data/products.json";
export const getProducts = () => products;
export const getProduct = (id) =>
  products.find((product) => String(product.id) === String(id));
export const categories = [
  ...new Set(products.map((product) => product.category)),
];
export const brands = [...new Set(products.map((product) => product.brand))];
