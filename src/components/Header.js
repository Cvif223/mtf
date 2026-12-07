import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="Мурманский траловый флот — на главную">
          <span className="brand-symbol" aria-hidden="true">МТФ</span>
          <span className="brand-copy">
            <strong>Мурманский траловый флот</strong>
            <small>Рыба и морепродукты с Севера</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Основная навигация">
          <a href="#home">Главная</a>
          <a href="#about">О компании</a>
          <a href="#catalog">Каталог</a>
          <a href="#fleet">Флот</a>
          <a href="#production">Производство</a>
          <a href="#team">Команда</a>
          <a href="#faq">FAQ</a>
          <a href="#contacts">Контакты</a>
        </nav>

        <a className="header-request" href="#partners">Запросить условия <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}
