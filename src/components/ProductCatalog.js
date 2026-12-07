import React, { useState } from "react";
import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";

export default function ProductCatalog(props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Все категории");

  const categories = [
    "Все категории",
    "Донная рыба",
    "Пелагическая рыба",
    "Морепродукты",
    "Продукция переработки"
  ];

  const filteredProducts = props.products.filter((product) => {
    const searchText = query.trim().toLowerCase();
    const productText = `${product.adjective} ${product.title} ${product.description} ${product.category}`.toLowerCase();
    const matchesText = productText.includes(searchText);
    const matchesCategory = category === "Все категории" || product.category === category;
    return matchesText && matchesCategory;
  });

  return (
    <section className="section section-light" id="catalog">
      <div className="container">
        <SectionTitle
          kicker="Каталог продукции"
          title="Рыба и морепродукты"
          description="Каталог показывает основные товарные направления. Фактический ассортимент, форму выпуска, упаковку и условия поставки необходимо уточнять по конкретной партии."
        />

        <div className="catalog-controls">
          <label className="search-control">
            <span>Поиск по каталогу</span>
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Например, креветка"
            />
          </label>

          <label className="filter-control">
            <span>Категория</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>

          <button
            className="button button-quiet"
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Все категории");
            }}
          >
            Сбросить
          </button>
        </div>

        <p className="results-count" aria-live="polite">Найдено позиций: {filteredProducts.length}</p>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                adjective={product.adjective}
                title={product.title}
                category={product.category}
                description={product.description}
                format={product.format}
                storage={product.storage}
                image={product.image}
                note={product.note}
                onRequest={props.onRequest}
              />
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <strong>Ничего не найдено</strong>
            <p>Измените поисковый запрос или выберите другую категорию.</p>
          </div>
        )}

        <p className="image-disclaimer">
          Фотографии в каталоге используются как иллюстрации и не подтверждают наличие конкретной партии или соответствие её внешнего вида изображению.
        </p>
      </div>
    </section>
  );
}
