import React from "react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <img
          src="/images/arctic-trawler.png"
          alt="Иллюстрация рыболовного траулера в северном море"
        />
      </div>
      <div className="container hero-content">
        <p className="eyebrow">Мурманск · Рыбный промысел</p>
        <h1>Мурманский<br />траловый флот</h1>
        <p className="hero-subtitle">Рыба и морепродукты из северных морей</p>
        <p className="hero-note">
          Учебный демонстрационный сайт о промысле, продукции и запросе оптовой поставки.
        </p>
        <a className="button button-primary" href="#catalog">Перейти к продукции <span>→</span></a>
      </div>
      <div className="hero-bottom container">
        <span>Северный бассейн</span>
        <span>Промысел и переработка</span>
        <span>Информация о поставках — по запросу</span>
      </div>
    </section>
  );
}
