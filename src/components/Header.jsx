import React from "react";

const Header = () => {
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
    <header className="header">
      <h1>Semion Krasiuk</h1>
      <nav className="nav">
        <a href="#home" onClick={(e) => handleScroll(e, "home")}>
          Strona tytułowa
        </a>
        <a href="#experience" onClick={(e) => handleScroll(e, "experience")}>
          Doświadczenie
        </a>
        <a href="#education" onClick={(e) => handleScroll(e, "education")}>
          Edukacja
        </a>
        <a href="#skills" onClick={(e) => handleScroll(e, "skills")}>
          Umiejętności
        </a>
        <a href="#contact" onClick={(e) => handleScroll(e, "contact")}>
          Kontakt
        </a>
      </nav>
    </header>
  );
};

export default Header;
