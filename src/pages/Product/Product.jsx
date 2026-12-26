import { Link, useParams } from "react-router-dom";
import { Heart, ShoppingBag, Star, Truck, ShieldCheck } from "lucide-react";
import { getProduct, getProducts } from "../../services/productsService";
import useCart from "../../context/useCart";
import formatPrice from "../../utils/formatPrice";
import ProductGrid from "../../components/products/ProductGrid";
import ProductImage from "../../components/products/ProductImage";
import NotFound from "../NotFound/NotFound";
const labels = {
  screen: "Экран",
  storage: "Память",
  processor: "Процессор",
  battery: "Аккумулятор",
  camera: "Камера",
};
export default function Product() {
  const { id } = useParams();
  const product = getProduct(id);
  const { addToCart, toggleFavorite, favorites, cart } = useCart();
  if (!product) return <NotFound />;
  const favorite = favorites.includes(product.id);
  const related = getProducts()
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 4);
  return (
    <div className="container page">
      <div className="breadcrumbs">
        <Link to="/catalog">Каталог</Link>
        <span>/</span>
        <Link to={"/catalog/" + encodeURIComponent(product.category)}>
          {product.category}
        </Link>
        <span>/</span>
        {product.name}
      </div>
      <div className="product-detail">
        <div className="detail-image">
          <ProductImage src={product.image} alt={product.name} loading="eager" />
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.brand}</p>
          <h1>{product.name}</h1>
          <div className="product-meta">
            <span>
              <Star size={16} fill="currentColor" /> {product.rating} ·{" "}
              {product.reviewsCount} отзывов
            </span>
            <span className={product.inStock ? "stock" : "muted"}>
              {product.inStock ? "В наличии" : "Нет в наличии"}
            </span>
          </div>
          <p className="detail-description">{product.description}</p>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <div className="detail-actions">
            <button
              className="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product)}
            >
              <ShoppingBag size={19} />
              {product.inStock ? "Добавить в корзину" : "Ожидаем поступления"}
            </button>
            <button
              className={
                "button button-outline " + (favorite ? "selected" : "")
              }
              aria-pressed={favorite}
              aria-label="В избранное"
              onClick={() => toggleFavorite(product.id)}
            >
              <Heart fill={favorite ? "currentColor" : "none"} size={21} />
            </button>
          </div>
          {cart.some((item) => item.id === product.id) && (
            <Link className="text-link" to="/cart">
              Товар в корзине · Перейти
            </Link>
          )}
          <div className="detail-perks">
            <span>
              <Truck size={19} /> Удобный выбор и оформление
            </span>
            <span>
              <ShieldCheck size={19} /> Демонстрационный заказ без оплаты
            </span>
          </div>
        </div>
      </div>
      <section className="specifications section">
        <h2>Всё в деталях</h2>
        <dl>
          {Object.entries(product.specifications).map(([key, value]) => (
            <div key={key}>
              <dt>{labels[key] || key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="muted">
          Данные учебного каталога приведены для демонстрации интерфейса.
        </p>
      </section>
      {related.length > 0 && (
        <section className="section">
          <div className="section-heading">
            <h2>Вам также понравится</h2>
            <Link className="text-link" to="/catalog">
              В каталог
            </Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
