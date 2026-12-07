import React from "react";
import BookingForm from "./BookingForm";

export default function PartnerSection(props) {
  return (
    <section className="section section-light" id="partners">
      <div className="container">
        <BookingForm
          selectedProduct={props.selectedProduct}
          onClearSelected={props.onClearSelected}
        />
      </div>
    </section>
  );
}
