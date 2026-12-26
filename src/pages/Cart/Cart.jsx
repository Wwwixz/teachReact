import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import useCart from "../../context/useCart";
import formatPrice from "../../utils/formatPrice";
import ProductImage from "../../components/products/ProductImage";
import EmptyState from "../../components/EmptyState";
export default function Cart() {
  const { cart, count, total, removeFromCart, updateQuantity } = useCart();
  return (
    <section className="container page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Ваш выбор</p>
          <h1>
            Корзина <span className="title-count">{count}</span>
          </h1>
        </div>
        <Link to="/catalog" className="text-link">
          Продолжить покупки
        </Link>
      </div>
      {!cart.length ? (
        <EmptyState title="В корзине пока пусто">
          Самое интересное уже ждёт вас в каталоге.
        </EmptyState>
      ) : (
        <div className="order-layout">
          <div className="cart-list">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <Link to={"/product/" + item.id} className="cart-image">
                  <ProductImage src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-info">
                  <span className="eyebrow">{item.brand}</span>
                  <h2>
                    <Link to={"/product/" + item.id}>{item.name}</Link>
                  </h2>
                  <p>{formatPrice(item.price)} / шт.</p>
                  <div className="quantity">
                    <button
                      aria-label={"Уменьшить количество: " + item.name}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus size={16} />
                    </button>
                    <output aria-label={"Количество: " + item.name}>
                      {item.quantity}
                    </output>
                    <button
                      disabled={item.quantity >= 99}
                      aria-label={"Увеличить количество: " + item.name}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div className="cart-item-total">
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                  <button
                    className="icon-button"
                    aria-label={"Удалить: " + item.name}
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={19} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <aside className="order-summary">
            <h2>Ваш заказ</h2>
            <div>
              <span>Товары ({count})</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div>
              <span>Доставка</span>
              <span>Бесплатно</span>
            </div>
            <div className="summary-total">
              <strong>Итого</strong>
              <strong>{formatPrice(total)}</strong>
            </div>
            <Link className="button" to="/checkout">
              Оформить заказ
            </Link>
            <p className="muted">
              Демонстрационное оформление.
              <br />
              Оплата не требуется.
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
