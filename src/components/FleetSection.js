import React from "react";
import fleetFacts from "../data/fleetFacts";
import VesselCard from "./VesselCard";
import SectionTitle from "./SectionTitle";

const symbols = ["⚓", "🌊", "🧭"];

export default function FleetSection() {
  return (
    <section className="section section-navy" id="fleet">
      <div className="container">
        <SectionTitle
          kicker="Промысловый флот"
          title="Море — наша рабочая среда"
          description="Флот связывает добычу водных биоресурсов, первичную обработку и последующие этапы движения продукции."
        />
        <div className="fleet-grid">
          {fleetFacts.map((fact, index) => (
            <VesselCard
              key={fact.id}
              symbol={symbols[index]}
              title={fact.title}
              description={fact.description}
              detail={fact.detail}
            />
          ))}
        </div>
        <div className="fleet-photo-note">
          <img src="/images/arctic-trawler.png" alt="Иллюстрация рыболовного траулера в северном море" />
          <p>Образ траулера в северном море. Изображение носит иллюстративный характер и не является фотографией конкретного судна.</p>
        </div>
        <a className="button button-light" href="https://mtf.norebo.ru/" target="_blank" rel="noreferrer">Официальный ресурс ПАО МТФ ↗</a>
      </div>
    </section>
  );
}
