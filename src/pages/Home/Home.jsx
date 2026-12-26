import { Link } from "react-router-dom";
import {
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  ShieldCheck,
  Truck,
  Sparkles,
  Tablet,
} from "lucide-react";
import useProducts from "../../hooks/useProducts";
import ProductGrid from "../../components/products/ProductGrid";
import ProductImage from "../../components/products/ProductImage";
const categoryIcons = [
  ["Смартфоны", Smartphone],
  ["Ноутбуки", Laptop],
  ["Наушники", Headphones],
  ["Часы", Watch],
  ["Планшеты", Tablet],
];
export default function Home() {
  const products = useProducts();
  return (
    <>
      <section className="container hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="olive-dot" /> Технологии. Эстетика. Вы.
          </p>
          <h1>
            Больше, чем
            <br />
            просто <span>техника.</span>
          </h1>
          <p className="hero-description">
            Устройства, которые вдохновляют.
            <br />
            Выбирайте лучшее для работы, творчества
            <br className="desktop-break" /> и маленьких радостей каждый день.
          </p>
          <Link className="button" to="/catalog">
            Открыть каталог
          </Link>
          <div className="hero-note">
            <span>Тщательно отобрано</span>
            <span>Создано для жизни</span>
          </div>
        </div>
        <div className="hero-visual">
          <span className="hero-orbit" />
          <span className="hero-word">nova</span>
          <ProductImage
            src="/images/products/iphone-16.webp"
            alt="iPhone 16"
            fetchPriority="high"
            loading="eager"
          />
          <div className="hero-caption">
            <div>
              <span className="eyebrow">В центре внимания</span>
              <h2>iPhone 16</h2>
            </div>
            <Link to="/product/1" className="pill">
              Познакомиться
            </Link>
          </div>
        </div>
      </section>
      <section className="benefit-strip">
        <div className="container benefits">
          <div>
            <Truck />
            <span>
              Удобная доставка<small>Выбирайте в своём ритме</small>
            </span>
          </div>
          <div>
            <ShieldCheck />
            <span>
              Внимание к качеству<small>Продуманный выбор устройств</small>
            </span>
          </div>
          <div>
            <Sparkles />
            <span>
              Ничего лишнего<small>Только то, что вам нужно</small>
            </span>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Ваш следующий фаворит</p>
            <h2>Популярное сейчас</h2>
          </div>
          <Link className="text-link" to="/catalog">
            Смотреть всё
          </Link>
        </div>
        <ProductGrid
          products={[...products]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4)}
        />
      </section>
      <section className="container section categories-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Каждому — своё</p>
            <h2>Что вам по душе?</h2>
          </div>
        </div>
        <div className="category-grid">
          {categoryIcons.map(([name, Icon]) => (
            <Link
              className="category-card"
              key={name}
              to={"/catalog/" + encodeURIComponent(name)}
            >
              <Icon size={38} strokeWidth={1.2} />
              <h3>{name}</h3>
              <span>
                {products.filter((p) => p.category === name).length} в коллекции
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="container section">
        <div className="editorial">
          <p className="eyebrow">Философия nova</p>
          <h2>
            Меньше шума.
            <br />
            Больше смысла.
          </h2>
          <p>
            Мы верим, что хорошая техника делает жизнь проще. Поэтому собираем в
            одном месте устройства, в которых возможности встречаются с
            продуманным дизайном.
          </p>
          <Link className="button button-light" to="/about">
            Ближе к nova
          </Link>
          <span className="editorial-mark" aria-hidden="true">
            n.
          </span>
        </div>
      </section>
    </>
  );
}
