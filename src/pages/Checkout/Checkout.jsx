import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import useCart from "../../context/useCart";
import formatPrice from "../../utils/formatPrice";
import { validateCheckout } from "../../utils/validation";
import EmptyState from "../../components/EmptyState";
export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(null);
  const submitted = useRef(false);
  function submit(event) {
    event.preventDefault();
    if (submitted.current) return;
    const nextErrors = validateCheckout(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      event.currentTarget.elements
        .namedItem(Object.keys(nextErrors)[0])
        ?.focus();
      return;
    }
    submitted.current = true;
    setConfirmed({ number: "N-" + Date.now().toString().slice(-8), total });
    setValues({ name: "", phone: "", email: "", address: "" });
    clearCart();
  }
  if (confirmed)
    return (
      <section className="container page">
        <div className="empty-state confirmation">
          <CheckCircle2 size={56} />
          <p className="eyebrow">Спасибо за ваш выбор</p>
          <h1>Всё получилось!</h1>
          <p>
            Демонстрационный заказ {confirmed.number} оформлен.
            <br />
            Сумма: {formatPrice(confirmed.total)}.
          </p>
          <p>
            Это учебное подтверждение: товары не будут отправлены,
            <br />
            деньги не списаны, контактные данные не сохранены.
          </p>
          <Link className="button" to="/catalog">
            Вернуться в каталог
          </Link>
        </div>
      </section>
    );
  if (!cart.length)
    return (
      <section className="container page">
        <EmptyState title="Сначала выберите товары">
          Добавьте товары в корзину, чтобы перейти к оформлению.
        </EmptyState>
      </section>
    );
  const fields = [
    ["name", "Ваше имя", "text", "name", "Александр"],
    ["phone", "Телефон", "tel", "tel", "+7 999 123-45-67"],
    ["email", "Email", "email", "email", "you@example.com"],
    [
      "address",
      "Адрес доставки",
      "text",
      "street-address",
      "Город, улица, дом, квартира",
    ],
  ];
  return (
    <section className="container page">
      <div className="breadcrumbs">
        <Link to="/cart">Корзина</Link>
        <span>/</span>Оформление
      </div>
      <div className="page-heading">
        <h1>Оформление заказа</h1>
      </div>
      <form className="order-layout" noValidate onSubmit={submit}>
        <div className="checkout-form">
          <h2>Контактные данные</h2>
          <p className="muted">
            Все поля обязательны. Данные никуда не отправляются.
          </p>
          {fields.map(([name, label, type, autoComplete, placeholder]) => (
            <label key={name} htmlFor={name}>
              {label}
              <input
                id={name}
                name={name}
                aria-label={label}
                type={type}
                autoComplete={autoComplete}
                placeholder={placeholder}
                maxLength={name === "address" ? 300 : 100}
                required
                value={values[name]}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? name + "-error" : undefined}
                onChange={(event) =>
                  setValues({ ...values, [name]: event.target.value })
                }
              />
              {errors[name] && (
                <span id={name + "-error"} className="field-error">
                  {errors[name]}
                </span>
              )}
            </label>
          ))}
          <div className="demo-note">
            Учебный магазин: не вводите реальные персональные данные. Для
            проверки формы можно использовать вымышленные данные.
          </div>
        </div>
        <aside className="order-summary">
          <h2>Ваш заказ</h2>
          {cart.map((item) => (
            <div key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div>
            <span>Доставка</span>
            <span>Бесплатно</span>
          </div>
          <div className="summary-total">
            <strong>Итого</strong>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button className="button" type="submit">
            Подтвердить демозаказ
          </button>
          <p className="muted">Без оплаты и реальной доставки.</p>
        </aside>
      </form>
    </section>
  );
}
