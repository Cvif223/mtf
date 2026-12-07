import React, { useState } from "react";

const emptyForm = {
  company: "",
  contact: "",
  phone: "",
  email: "",
  comment: ""
};

export default function BookingForm(props) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submittedRequest, setSubmittedRequest] = useState(null);
  const selectedProduct = props.selectedProduct;

  function handleChange(event) {
    const name = event.target.name;
    const value = event.target.value;
    setFormData({ ...formData, [name]: value });
  }

  function validateForm() {
    const newErrors = {};

    if (formData.company.trim() === "") {
      newErrors.company = "Укажите название компании.";
    }
    if (formData.contact.trim() === "") {
      newErrors.contact = "Укажите контактное лицо.";
    }
    if (formData.phone.trim().replace(/\D/g, "").length < 10) {
      newErrors.phone = "Введите корректный номер телефона.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Введите корректный адрес электронной почты.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmittedRequest({
        ...formData,
        product: selectedProduct
          ? `${selectedProduct.adjective} ${selectedProduct.title}`
          : "Общий запрос по ассортименту"
      });
    }
  }

  function startNewRequest() {
    setSubmittedRequest(null);
    setFormData(emptyForm);
    setErrors({});
    props.onClearSelected();
  }

  if (submittedRequest) {
    return (
      <div className="success-message" role="status">
        <span className="success-icon">✓</span>
        <p className="section-kicker">Демонстрационный результат</p>
        <h3>Запрос подготовлен</h3>
        <p>Все обязательные поля заполнены корректно. В учебной версии данные остаются только в состоянии страницы и не отправляются в компанию.</p>
        <div className="success-details">
          <strong>{submittedRequest.product}</strong>
          <span>Компания: {submittedRequest.company}</span>
          <span>Контактное лицо: {submittedRequest.contact}</span>
          <span>Телефон: {submittedRequest.phone}</span>
          <span>E-mail: {submittedRequest.email}</span>
        </div>
        <button className="button button-primary" type="button" onClick={startNewRequest}>Создать новый запрос</button>
      </div>
    );
  }

  return (
    <form className="request-form" onSubmit={handleSubmit} noValidate>
      <div className="form-intro">
        <p className="section-kicker">Партнёрам</p>
        <h2>Запросить условия поставки</h2>
        <p>Оставьте контактные данные и укажите интересующую позицию. В учебном прототипе форма проверяет введённые данные и показывает результат без отправки на сервер.</p>
      </div>

      <div className="selected-product-panel">
        <div>
          <span>Интересующая позиция</span>
          <strong>{selectedProduct ? `${selectedProduct.adjective} ${selectedProduct.title}` : "Общий запрос по ассортименту"}</strong>
        </div>
        {selectedProduct && (
          <button className="selected-product-clear" type="button" onClick={props.onClearSelected}>
            Сбросить выбор
          </button>
        )}
      </div>

      <div className="form-grid">
        <label className="form-field">
          <span>Название компании *</span>
          <input name="company" value={formData.company} onChange={handleChange} placeholder="ООО «Компания»" aria-invalid={Boolean(errors.company)} required />
          {errors.company && <small className="field-error">{errors.company}</small>}
        </label>

        <label className="form-field">
          <span>Контактное лицо *</span>
          <input name="contact" value={formData.contact} onChange={handleChange} placeholder="Имя и фамилия" aria-invalid={Boolean(errors.contact)} required />
          {errors.contact && <small className="field-error">{errors.contact}</small>}
        </label>

        <label className="form-field">
          <span>Телефон *</span>
          <input name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+7 (___) ___-__-__" aria-invalid={Boolean(errors.phone)} required />
          {errors.phone && <small className="field-error">{errors.phone}</small>}
        </label>

        <label className="form-field">
          <span>E-mail *</span>
          <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="name@company.ru" aria-invalid={Boolean(errors.email)} required />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>

        <label className="form-field form-field-wide">
          <span>Комментарий к запросу</span>
          <textarea name="comment" value={formData.comment} onChange={handleChange} rows="4" placeholder="Желаемый объём, формат продукции или вопросы по поставке" />
        </label>
      </div>

      <div className="form-footer">
        <a className="text-link" href="#catalog">Вернуться к каталогу</a>
        <button className="button button-primary" type="submit">Проверить и отправить запрос</button>
      </div>
    </form>
  );
}
