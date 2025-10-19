import React from "react";

const Home = () => {
  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offsetTop =
        element.getBoundingClientRect().top + window.pageYOffset - 150;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="title-page section">
      <div className="profile">
        <img
          src="./src/img/sem_wyc_2024.jpg"
          alt="Zdjęcie profilowe"
          className="profile-img"
        />
        <h2>Semion Krasiuk</h2>
        <p className="title">Junior Developer</p>
      </div>

      <div className="bio">
        <h3>O mnie</h3>
        <p>
          Doświadczony programista, chętny do nauki i rozwoju.
          Sprawdź moje projekty na{" "}
          <a
            href="https://github.com/jankowalski"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{" "}
          lub profil na{" "}
          <a
            href="https://linkedin.com/in/jankowalski"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          .
        </p>
      </div>
      <div className="quick-links">
        <h3>Szybkie linki</h3>
        <ul>
          <li>
            <a
              href="#experience"
              onClick={(e) => handleScroll(e, "experience")}
            >
              Zobacz doświadczenie <i className="fas fa-briefcase"></i>
            </a>
          </li>
          <li>
            <a href="#education" onClick={(e) => handleScroll(e, "education")}>
              Edukacja <i className="fas fa-graduation-cap"></i>
            </a>
          </li>
          <li>
            <a href="#skills" onClick={(e) => handleScroll(e, "skills")}>
              Umiejętności <i className="fas fa-tools"></i>
            </a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => handleScroll(e, "contact")}>
              Kontakt <i className="fas fa-envelope"></i>
            </a>
          </li>
          <li>
            <a href="#summary" onClick={(e) => handleScroll(e, "summary")}>
              Podsumowanie <i className="fas fa-file-alt"></i>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Home;
