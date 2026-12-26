export default function filterProducts(products, filters = {}) {
  const query = (filters.query || "").trim().toLocaleLowerCase("ru");
  return products.filter(
    (product) =>
      (!filters.category || product.category === filters.category) &&
      (!filters.brand || product.brand === filters.brand) &&
      (filters.min === "" ||
        filters.min == null ||
        product.price >= Number(filters.min)) &&
      (filters.max === "" ||
        filters.max == null ||
        product.price <= Number(filters.max)) &&
      (!filters.inStock || product.inStock) &&
      (!query ||
        (product.name + " " + product.brand)
          .toLocaleLowerCase("ru")
          .includes(query)),
  );
}
