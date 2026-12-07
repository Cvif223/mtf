import React, { useState } from "react";

export default function FaqItem(props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className={isOpen ? "faq-item faq-open" : "faq-item"}>
      <button className="faq-question" type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
        <span>{props.question}</span>
        <span className="faq-mark">{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && <div className="faq-answer"><p>{props.answer}</p></div>}
    </article>
  );
}
