import { getProducts } from "../services/productsService";
export default function useProducts() {
  return getProducts();
}
