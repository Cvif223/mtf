import React, { useState } from "react";

export default function ProductCard(props) {
  const [isSaved, setIsSaved] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const product = props.product;

  function handleSave() {
    setIsSaved(!isSaved);
  }

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={props.image} alt={`Иллюстрация продукта: ${props.title}`} className="product-image" />
        <button
          className={isSaved ? "favorite-button favorite-active" : "favorite-button"}
          type="button"
          onClick={handleSave}
          aria-pressed={isSaved}
          aria-label={isSaved ? "Снять отметку с позиции" : "Отметить позицию"}
          title={isSaved ? "Снять отметку" : "Отметить позицию"}
        >
          {isSaved ? "✓ Отмечено" : "☆ Отметить"}
        </button>
      </div>

      <div className="product-card-body">
        <p className="product-category">{props.category}</p>
        <h3>
          <span className="product-adjective">
            {props.adjective} {props.title.toLowerCase()}
          </span>
        </h3>        <p className="product-description">{props.description}</p>
        <p className="product-note">{props.note}</p>

        {showDetails && (
          <div className="product-details">
            <p><strong>Формат:</strong> {props.format}</p>
            <p><strong>Хранение:</strong> {props.storage}</p>
          </div>
        )}

        <div className="product-actions">
          <button className="button button-outline button-small" type="button" onClick={() => setShowDetails(!showDetails)}>
            {showDetails ? "Скрыть" : "Подробнее"}
          </button>
          <a
            className="button button-primary button-small"
            href="#partners"
            onClick={() => props.onRequest(product)}
          >
            Запросить условия
          </a>
        </div>
      </div>
    </article>
  );
}
