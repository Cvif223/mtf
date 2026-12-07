import React from "react";

export default function VesselCard(props) {
  return (
    <article className="fleet-card">
      <div className="fleet-card-icon" aria-hidden="true">{props.symbol}</div>
      <div>
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        <strong>{props.detail}</strong>
      </div>
    </article>
  );
}
