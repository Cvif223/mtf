import React from "react";
import SectionTitle from "./SectionTitle";

export default function AboutSection() {
  return (
    <section className="section section-light" id="about">
      <div className="container about-layout">
        <div>
          <SectionTitle kicker="О предприятии" title="Мурманский траловый флот" />
          <p className="body-copy">ПАО «Мурманский траловый флот» — рыбодобывающее предприятие, расположенное в Мурманске. История мурманского тралового промысла насчитывает более ста лет.</p>
          <p className="body-copy">Основное направление деятельности — морское рыболовство. В центре внимания этого учебного макета — промысловый флот, ассортимент рыбной продукции, производственные этапы и взаимодействие с потенциальными партнёрами.</p>
        </div>
        <div className="about-card">
          <span className="about-card-label">Официальный ресурс</span>
          <strong>ПАО «МТФ»</strong>
          <p>Актуальная корпоративная информация и сведения для акционеров размещаются на официальном сайте общества.</p>
          <a className="text-link" href="https://mtf.norebo.ru/" target="_blank" rel="noreferrer">Перейти на официальный ресурс ↗</a>
          <div className="about-disclaimer">Этот сайт — учебный концепт для дисциплины «Человеко-машинный интерфейс», а не официальный ресурс компании.</div>
        </div>
      </div>
    </section>
  );
}
