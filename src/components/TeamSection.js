import React from "react";
import SectionTitle from "./SectionTitle";

const additionalRoles = [
  "Заместитель генерального директора",
  "Директор по стратегическому развитию",
  "Директор по международным отношениям",
  "Директор по логистике и снабжению",
  "Директор по развитию флота",
  "Руководитель коммерческих переговоров"
];

export default function TeamSection() {
  return (
    <section className="section section-soft team-section" id="team">
      <div className="container">
        <SectionTitle
          kicker="Люди проекта"
          title="Команда, которая держит курс"
          description="Немного характера, северного настроения и хорошего чувства юмора — у каждого своя зона ответственности."
        />

        <div className="team-grid">
          <article className="team-card">
            <div className="team-photo-wrap">
              <img src="/images/team-director.webp" alt="Портрет участника учебного проекта — генерального директора" className="team-photo" />
            </div>
            <div className="team-card-body">
              <p className="team-role-label">Руководство</p>
              <h3>Генеральный директор</h3>
              <p className="team-description">Отвечает за общий курс и стратегическое направление проекта.</p>
            </div>
          </article>

          <article className="team-card team-card-featured">
            <div className="team-photo-wrap">
              <img src="/images/team-commercial.webp" alt="Портрет участника учебного проекта — коммерческого директора" className="team-photo" />
            </div>
            <div className="team-card-body">
              <p className="team-role-label">Коммерческий блок</p>
              <h3>Коммерческий директор</h3>
              <p className="team-description">И ещё несколько направлений, которые он уверенно держит под контролем:</p>
              <ul className="team-roles-list">
                {additionalRoles.map((role) => <li key={role}>{role}</li>)}
              </ul>
            </div>
          </article>

          <article className="team-card team-card-dog">
            <div className="team-photo-wrap">
              <img src="/images/team-quality.webp" alt="Пёс в деловом образе — главный инспектор качества учебного проекта" className="team-photo" />
            </div>
            <div className="team-card-body">
              <p className="team-role-label">Особый контроль</p>
              <h3>Директор по контролю качества</h3>
              <p className="team-description">Главный инспектор. Ни одна рыбка не пройдёт проверку без внимательного взгляда.</p>
              <span className="team-stamp">Главный инспектор</span>
            </div>
          </article>
        </div>

        <p className="team-disclaimer">Имена и должности в этом разделе — художественная часть учебного макета. Они не являются сведениями об официальном руководстве или сотрудниках ПАО «МТФ».</p>
      </div>
    </section>
  );
}
