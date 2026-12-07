import React from "react";
import SectionTitle from "./SectionTitle";

export default function ContactsSection() {
  return (
    <section className="section section-soft" id="contacts">
      <div className="container contacts-layout">
        <div>
          <SectionTitle kicker="Связь" title="Контактная информация" description="Контактные данные ПАО «Мурманский траловый флот», опубликованные на официальном ресурсе общества." />
        </div>
        <div className="contact-card">
          <p><strong>Адрес</strong><span>183038, Россия, г. Мурманск, ул. Шмидта, д. 43, офис 401</span></p>
          <p><strong>Телефон</strong><a href="tel:+78152288111">+7 (8152) 288-111</a></p>
          <p><strong>Официальный сайт</strong><a href="https://mtf.norebo.ru/" target="_blank" rel="noreferrer">mtf.norebo.ru ↗</a></p>
        </div>
      </div>
    </section>
  );
}
