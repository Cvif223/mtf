import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <span className="brand-symbol brand-symbol-footer">МТФ</span>
          <div>
            <strong>Мурманский траловый флот</strong>
            <span>Рыба и морепродукты с Севера</span>
          </div>
        </div>
        <div className="footer-links">
          <a href="#catalog">Каталог</a>
          <a href="#fleet">Флот</a>
          <a href="#team">Команда</a>
          <a href="#partners">Партнёрам</a>
          <a href="#contacts">Контакты</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 · Учебный проект по дисциплине «Человеко-машинный интерфейс»</span>
          <span>Не является официальным сайтом ПАО «МТФ»</span>
          <a href="#home">Наверх ↑</a>
        </div>
      </div>
    </footer>
  );
}
