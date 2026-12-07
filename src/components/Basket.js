import React from "react";

export default function Basket(props) {
  return (
    <section className="section section-soft" id="request-list">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Список выбранной продукции</p>
          <h2>Запрос на поставку</h2>
          <p className="section-intro">Добавьте интересующие позиции из каталога, укажите количество и отправьте запрос. Это демонстрационный сценарий — данные не передаются на сервер.</p>
        </div>

        {props.cart.length > 0 ? (
          <div className="basket-panel">
            <div className="basket-items">
              {props.cart.map((item) => (
                <div className="basket-row" key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <div className="basket-product-info">
                    <strong>{item.title}</strong>
                    <span>{item.category}</span>
                  </div>
                  <div className="quantity-control" aria-label="Количество в килограммах">
                    <button type="button" onClick={() => props.onChangeQuantity(item.id, -1)} aria-label="Уменьшить количество">−</button>
                    <strong>{item.quantity} кг</strong>
                    <button type="button" onClick={() => props.onChangeQuantity(item.id, 1)} aria-label="Увеличить количество">+</button>
                  </div>
                  <button className="remove-button" type="button" onClick={() => props.onRemove(item.id)}>Удалить</button>
                </div>
              ))}
            </div>
            <div className="basket-summary">
              <span>Позиций: {props.cart.length}</span>
              <span>Общий вес: {props.totalQuantity} кг</span>
              <a className="button button-primary" href="#partners">Перейти к форме заявки</a>
            </div>
          </div>
        ) : (
          <div className="empty-basket">
            <span className="empty-basket-icon">＋</span>
            <strong>Список пока пуст</strong>
            <p>Выберите товары в каталоге, чтобы добавить их в запрос на поставку.</p>
            <a className="button button-primary" href="#catalog">Открыть каталог</a>
          </div>
        )}
      </div>
    </section>
  );
}
