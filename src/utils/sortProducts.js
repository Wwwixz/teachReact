export default function sortProducts(products, sort = "rating") {
  const comparators = {
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    name: (a, b) => a.name.localeCompare(b.name, "ru"),
  };
  return [...products].sort(comparators[sort] || comparators.rating);
}
