import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="logo" to="/">
            nova<span>.</span>
          </Link>
          <p>
            Технологии, которые становятся
            <br />
            частью вашей жизни.
          </p>
        </div>
        <div>
          <h3>Магазин</h3>
          <Link to="/catalog">Каталог товаров</Link>
          <Link to="/favorites">Избранное</Link>
          <Link to="/cart">Корзина</Link>
        </div>
        <div>
          <h3>Знакомство с nova</h3>
          <Link to="/about">О нас</Link>
          <Link to="/about#delivery">Доставка и оплата</Link>
          <Link to="/about#service">Помощь и сервис</Link>
        </div>
        <div>
          <h3>Всё начинается с выбора</h3>
          <p>
            Продуманные устройства.
            <br />
            Ничего лишнего.
          </p>
          <Link to="/catalog" className="text-link">
            Найти своё
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} nova.</span>
        <span>Демонстрационный магазин. Заказы и оплата — учебные.</span>
      </div>
    </footer>
  );
}
