import React from "react";

const Skills = () => {
  return (
    <section id="skills" className="section">
      <h2>Umiejętności</h2>
      <ul className="skills-list">
        <li>
          <i className="fab fa-react"></i> React - Zaawansowany
        </li>
        <li>
          <i className="fab fa-node-js"></i> Node.js - Zaawansowany
        </li>
        <li>
          <i className="fab fa-sass"></i> SCSS/CSS - Średniozaawansowany
        </li>
        <li>
          <i className="fas fa-git-alt"></i> SQLite - Zaawansowany
        </li>
        <li>
          <i className="fab fa-python"></i> Python - Zaawansowany
        </li>
        <li>Języki: Polski, Angielski, Białoruski, Rosyjski</li>
      </ul>
      <p>
        Pełne portfolio:{" "}
        <a
          href="https://github.com/Simsimkr/"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>{" "}
        |{" "}
        <a
          href="https://www.linkedin.com/in/s-k-415957388/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </p>
    </section>
  );
};

export default Skills;