import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="container page">
      <div className="empty-state not-found">
        <span className="error-number">404</span>
        <h1>Кажется, здесь ничего нет</h1>
        <p>
          Страница или товар не найдены.
          <br />
          Но в nova ещё много интересного.
        </p>
        <div className="detail-actions">
          <Link className="button" to="/catalog">
            В каталог
          </Link>
          <Link className="button button-outline" to="/">
            На главную
          </Link>
        </div>
      </div>
    </section>
  );
}
