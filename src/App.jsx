import { useState } from "react";
import Home from "./components/Home";
import Skills from "./components/Skills";
import Projects from "./components/Project";
import Reflection from "./components/Reflection";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={`app ${theme}`}>
      <header className="site-header">
        <div className="site-brand">MyPortfolio</div>

        <nav className="site-nav">
          <a href="#home">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#reflection">Reflection</a>
        </nav>

        <button onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </header>

      <main>
        <section id="home"><Home /></section>
        <section id="skills"><Skills /></section>
        <section id="projects"><Projects /></section>
        <section id="reflection"><Reflection /></section>
      </main>
    </div>
  );
}

export default App;