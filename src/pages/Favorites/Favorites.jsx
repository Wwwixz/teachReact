import useCart from "../../context/useCart";
import useProducts from "../../hooks/useProducts";
import ProductGrid from "../../components/products/ProductGrid";
import EmptyState from "../../components/EmptyState";
export default function Favorites() {
  const { favorites } = useCart();
  const products = useProducts().filter((product) =>
    favorites.includes(product.id),
  );
  return (
    <section className="container page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Сохраните на потом</p>
          <h1>
            Избранное <span className="title-count">{products.length}</span>
          </h1>
        </div>
      </div>
      {products.length ? (
        <ProductGrid products={products} />
      ) : (
        <EmptyState title="Здесь будет то, что нравится">
          Нажмите на сердечко у товара, чтобы сохранить его здесь.
        </EmptyState>
      )}
    </section>
  );
}
