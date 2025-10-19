import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="section">
      <h2>Kontakt</h2>
      <p>
        <i className="fas fa-envelope"></i> Email:{" "}
        <a href="mailto:simsimkr7@example.com">simsimkr7@example.com</a>
      </p>
      <p>
        <i className="fas fa-phone"></i> Telefon:{" "}
        <a href="tel:+48123456789">+48 123 456 789</a>
      </p>
      <p>
        <i className="fab fa-linkedin"></i> LinkedIn:{" "}
        <a
          href="https://www.linkedin.com/in/s-k-415957388/"
          target="_blank"
          rel="noopener noreferrer"
        >
          linkedin.com/in/s-k-415957388
        </a>
      </p>
      <p>
        <i className="fab fa-github"></i> GitHub:{" "}
        <a
          href="https://github.com/Simsimkr/"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/Simsimkr
        </a>
      </p>
      <form className="contact-form">
        <h3>Wyślij wiadomość</h3>
        <input type="text" placeholder="Imię" />
        <input type="email" placeholder="Email" />
        <textarea placeholder="Wiadomość"></textarea>
        <button type="submit">Wyślij</button>
      </form>
    </section>
  );
};

export default Contact;
