import React from "react";

export default function SectionTitle(props) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{props.kicker}</p>
      <h2>{props.title}</h2>
      {props.description && <p className="section-intro">{props.description}</p>}
    </div>
  );
}
