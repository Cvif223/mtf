import React from "react";
import SectionTitle from "./SectionTitle";

const stages = [
  { number: "01", title: "Вылов", text: "Добыча водных биоресурсов в разрешённых районах промысла." },
  { number: "02", title: "Обработка", text: "Первичная обработка улова в соответствии с технологией конкретного судна." },
  { number: "03", title: "Охлаждение или заморозка", text: "Способ подготовки зависит от типа судна и характеристик продукции." },
  { number: "04", title: "Хранение и доставка", text: "Соблюдение температурного режима и требований, указанных в документации партии." }
];

export default function ProductionSection() {
  return (
    <section className="section section-soft" id="production">
      <div className="container">
        <SectionTitle
          kicker="Производство"
          title="От промысла до поставки"
          description="Путь продукции зависит от типа судна, технологии обработки и требований к конкретной партии."
        />
        <div className="production-grid">
          {stages.map((stage) => (
            <article className="production-step" key={stage.number}>
              <span className="step-number">{stage.number}</span>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
            </article>
          ))}
        </div>
        <div className="production-note">
          <strong>Почему рыбу замораживают в море?</strong>
          <p>
            Быстрое охлаждение или замораживание помогает сохранить качество улова во время рейса. При этом не вся продукция обязательно проходит одинаковую обработку на борту: отдельные технологические схемы предусматривают доставку охлаждённого сырья на берег. Конкретный способ должен быть указан в документах партии.
          </p>
        </div>
      </div>
    </section>
  );
}
