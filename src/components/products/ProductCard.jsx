import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Check, Star } from "lucide-react";
import useCart from "../../context/useCart";
import formatPrice from "../../utils/formatPrice";
import ProductImage from "./ProductImage";
export default function ProductCard({ product }) {
  const { favorites, toggleFavorite, addToCart, cart } = useCart();
  const favorite = favorites.includes(product.id);
  const inCart = cart.some((item) => item.id === product.id);
  return (
    <article className="product-card group">
      <div className="product-image">
        <Link
          to={"/product/" + product.id}
          aria-label={"Подробнее: " + product.name}
        >
          <ProductImage src={product.image} alt={product.name} />
        </Link>
        <button
          className={
            "icon-button favorite-button " + (favorite ? "selected" : "")
          }
          aria-label={
            (favorite ? "Убрать из избранного: " : "В избранное: ") +
            product.name
          }
          aria-pressed={favorite}
          onClick={() => toggleFavorite(product.id)}
        >
          <Heart size={20} fill={favorite ? "currentColor" : "none"} />
        </button>
        {!product.inStock && (
          <span className="product-label">Скоро в наличии</span>
        )}
      </div>
      <div className="product-info">
        <span className="eyebrow">{product.brand}</span>
        <h3>
          <Link to={"/product/" + product.id}>{product.name}</Link>
        </h3>
        <div className="product-meta">
          <span>
            <Star size={14} fill="currentColor" /> {product.rating}
          </span>
          <span className={product.inStock ? "stock" : "muted"}>
            {product.inStock ? "В наличии" : "Нет в наличии"}
          </span>
        </div>
        <div className="product-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <button
            className="bag-button"
            disabled={!product.inStock}
            onClick={() => addToCart(product)}
            aria-label={"Добавить в корзину: " + product.name}
          >
            {inCart ? <Check size={19} /> : <ShoppingBag size={19} />}
          </button>
        </div>
      </div>
    </article>
  );
}
