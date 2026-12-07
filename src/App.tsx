import React, { useState } from "react";
import "./styles.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import FleetSection from "./components/FleetSection";
import ProductionSection from "./components/ProductionSection";
import ProductCatalog from "./components/ProductCatalog";
import TeamSection from "./components/TeamSection";
import FaqSection from "./components/FaqSection";
import PartnerSection from "./components/PartnerSection";
import ContactsSection from "./components/ContactsSection";
import Footer from "./components/Footer";

import products from "./data/products";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  function handleProductRequest(product) {
    setSelectedProduct(product);
  }

  function clearSelectedProduct() {
    setSelectedProduct(null);
  }

  return (
    <div className="page">
      <Header />
      <main>
        <Hero />

        <section className="benefits-strip" aria-label="Ключевые направления">
          <div className="container benefits-grid">
            <div>
              <span className="benefit-icon">⚓</span>
              <strong>Промысловый флот</strong>
              <small>морское рыбодобывающее предприятие</small>
            </div>
            <div>
              <span className="benefit-icon">❄</span>
              <strong>Северные воды</strong>
              <small>рыбный промысел в северных районах</small>
            </div>
            <div>
              <span className="benefit-icon">◈</span>
              <strong>Обработка улова</strong>
              <small>технология зависит от судна и партии</small>
            </div>
            <div>
              <span className="benefit-icon">✓</span>
              <strong>Качество продукции</strong>
              <small>условия подтверждаются документами</small>
            </div>
          </div>
        </section>

        <AboutSection />
        <ProductCatalog products={products} onRequest={handleProductRequest} />
        <FleetSection />
        <ProductionSection />
        <TeamSection />
        <FaqSection />
        <PartnerSection
          selectedProduct={selectedProduct}
          onClearSelected={clearSelectedProduct}
        />
        <ContactsSection />
      </main>
      <Footer />
    </div>
  );
}
