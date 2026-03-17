import { useState } from "react";

const SKILLS = [
  {
    name: "HTML",
    level: 90,
    description:
      "I write clean, semantic HTML so browsers and screen readers understand the content structure.",
  },
  {
    name: "CSS",
    level: 85,
    description:
      "I style pages using modern CSS (flexbox, grid, variables) to make designs responsive and polished.",
  },
  {
    name: "JavaScript",
    level: 75,
    description:
      "I add interactivity and logic using JavaScript, such as form handling, animations, and data updates.",
  },
  {
    name: "React",
    level: 60,
    description:
      "I build reusable UI components with React and manage state using hooks for dynamic pages.",
  },
];

function Skills() {
  const [active, setActive] = useState(null);

  return (
    <div className="skills">
      <h2>My Skills</h2>
      <p className="hint">Click a skill to learn more.</p>

      <div className="skills-container">
        {SKILLS.map((skill) => (
          <div key={skill.name} className="skill-item">
            <button
              type="button"
              className={`skill-pill ${active === skill.name ? "active" : ""}`}
              onClick={() => setActive((prev) => (prev === skill.name ? null : skill.name))}
            >
              <span className="skill-name">{skill.name}</span>
              <div className="progress">
                <div className="progress-bar" style={{ width: `${skill.level}%` }}></div>
              </div>
              {active === skill.name && (
                <p className="skill-detail">{skill.description}</p>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
