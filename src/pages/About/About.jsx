import { Link } from "react-router-dom";
import { Sparkles, Heart, ShieldCheck } from "lucide-react";
export default function About() {
  return (
    <div className="container page">
      <div className="breadcrumbs">
        <Link to="/">Главная</Link>
        <span>/</span>О нас
      </div>
      <section className="about-hero">
        <p className="eyebrow">Приятно познакомиться</p>
        <h1>
          Технологии с характером.
          <br />
          <span>И с заботой о вас.</span>
        </h1>
        <p>
          nova — пространство для тех, кто ценит хороший дизайн и осмысленный
          выбор. Мы собираем электронику, которая помогает работать, создавать и
          замечать больше.
        </p>
      </section>
      <section className="about-values">
        <article>
          <Sparkles />
          <h2>Продуманный выбор</h2>
          <p>
            От смартфона до наушников — каждая категория помогает найти
            устройство под ваши задачи.
          </p>
        </article>
        <article>
          <Heart />
          <h2>Личный подход</h2>
          <p>
            Сохраняйте любимые товары и возвращайтесь к выбору, когда будете
            готовы.
          </p>
        </article>
        <article>
          <ShieldCheck />
          <h2>Прозрачность</h2>
          <p>
            Цена, наличие и характеристики всегда перед вами. Никаких скрытых
            платежей.
          </p>
        </article>
      </section>
      <section className="about-info section" id="delivery">
        <h2>Доставка и оплата</h2>
        <p>
          nova — учебный frontend-проект. Здесь можно пройти весь путь от выбора
          устройства до подтверждения заказа. Доставка в расчёте бесплатная;
          реальные платежи, отправка заказов и обработка персональных данных не
          выполняются.
        </p>
      </section>
      <section className="about-info section" id="service">
        <h2>Помощь с выбором</h2>
        <p>
          Используйте фильтры в каталоге, изучайте характеристики на странице
          товара и сохраняйте понравившиеся устройства. Корзина и избранное
          сохраняются в этом браузере. Контактные данные из формы оформления не
          сохраняются.
        </p>
        <Link className="button" to="/catalog">
          Найти своё устройство
        </Link>
      </section>
    </div>
  );
}
