import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import useCart from "../../context/useCart";
export default function Header() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { count, favorites } = useCart();
  function submit(event) {
    event.preventDefault();
    navigate(
      "/catalog" +
        (search.trim() ? "?q=" + encodeURIComponent(search.trim()) : ""),
    );
    setOpen(false);
  }
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="nova — главная">
          nova<span>.</span>
        </Link>
        <nav
          className={"nav " + (open ? "is-open" : "")}
          aria-label="Основная навигация"
        >
          {[
            ["/", "Главная"],
            ["/catalog", "Каталог"],
            ["/about", "О нас"],
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <form className="header-search" onSubmit={submit} role="search">
          <input
            aria-label="Поиск товаров"
            placeholder="Найти что-то особенное"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button aria-label="Найти">
            <Search size={19} />
          </button>
        </form>
        <div className="header-actions">
          <Link
            className="icon-button"
            to="/favorites"
            aria-label={"Избранное: " + favorites.length}
          >
            <Heart size={22} />
            {favorites.length > 0 && (
              <span className="badge">{favorites.length}</span>
            )}
          </Link>
          <Link
            className="icon-button"
            to="/cart"
            aria-label={"Корзина: " + count}
          >
            <ShoppingBag size={22} />
            {count > 0 && <span className="badge">{count}</span>}
          </Link>
          <button
            className="icon-button menu-button"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
