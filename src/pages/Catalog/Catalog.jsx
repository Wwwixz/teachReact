import { Link, useParams, useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search } from "lucide-react";
import useProducts from "../../hooks/useProducts";
import { categories, brands } from "../../services/productsService";
import filterProducts from "../../utils/filterProducts";
import sortProducts from "../../utils/sortProducts";
import ProductGrid from "../../components/products/ProductGrid";

export default function Catalog() {
  const { category } = useParams();
  const [params, setParams] = useSearchParams();
  const filters = {
    category: category || params.get("category") || "",
    brand: params.get("brand") || "",
    query: params.get("q") || "",
    min: params.get("min") || "",
    max: params.get("max") || "",
    inStock: params.get("stock") === "1",
  };
  const products = sortProducts(
    filterProducts(useProducts(), filters),
    params.get("sort") || "rating",
  );
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  return (
    <section className="container page">
      <div className="breadcrumbs">
        <Link to="/">Главная</Link>
        <span>/</span>Каталог
      </div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Найдите своё</p>
          <h1>{category || "Каталог"}</h1>
        </div>
        <p className="muted">Технологии для вашего ритма жизни</p>
      </div>
      <div className="catalog-layout">
        <aside className="filters">
          <h2>
            <SlidersHorizontal size={18} /> Фильтры
          </h2>
          <label>
            <span id="category-label">Категория</span>
            <select
              aria-labelledby="category-label"
              value={filters.category}
              onChange={(event) => update("category", event.target.value)}
              disabled={Boolean(category)}
            >
              <option value="">Все категории</option>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          {category && (
            <Link className="text-link" to="/catalog">
              Все категории
            </Link>
          )}
          <label>
            <span id="brand-label">Бренд</span>
            <select
              aria-labelledby="brand-label"
              value={filters.brand}
              onChange={(event) => update("brand", event.target.value)}
            >
              <option value="">Все бренды</option>
              {brands.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>Цена, ₽</legend>
            <div className="price-inputs">
              <input
                aria-label="Минимальная цена"
                type="number"
                min="0"
                placeholder="От"
                value={filters.min}
                onChange={(event) => update("min", event.target.value)}
              />
              <input
                aria-label="Максимальная цена"
                type="number"
                min="0"
                placeholder="До"
                value={filters.max}
                onChange={(event) => update("max", event.target.value)}
              />
            </div>
          </fieldset>
          {filters.min &&
            filters.max &&
            Number(filters.min) > Number(filters.max) && (
              <p className="field-error">
                Цена «от» должна быть меньше цены «до».
              </p>
            )}
          <label className="checkbox">
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={(event) =>
                update("stock", event.target.checked ? "1" : "")
              }
            />
            Только в наличии
          </label>
          <Link className="reset-link" to="/catalog">
            Сбросить все фильтры
          </Link>
        </aside>
        <div className="catalog-results">
          <div className="catalog-search">
            <Search size={19} />
            <input
              aria-label="Поиск по названию и бренду"
              placeholder="Название или бренд"
              value={filters.query}
              onChange={(event) => update("q", event.target.value)}
            />
          </div>
          <div className="catalog-toolbar">
            <span role="status">Найдено товаров: {products.length}</span>
            <label className="sort-label">
              <span id="sort-label">Сортировка</span>
              <select
                aria-labelledby="sort-label"
                value={params.get("sort") || "rating"}
                onChange={(event) => update("sort", event.target.value)}
              >
                <option value="rating">По рейтингу</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
                <option value="name">По названию</option>
              </select>
            </label>
          </div>
          {products.length ? (
            <ProductGrid products={products} />
          ) : (
            <div className="empty-state">
              <Search size={36} />
              <h2>Ничего не нашлось</h2>
              <p>Попробуйте другой запрос или измените фильтры.</p>
              <Link className="button" to="/catalog">
                Сбросить фильтры
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
