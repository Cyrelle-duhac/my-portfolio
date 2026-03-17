import { useState } from "react";

const PROJECTS = [
  {
    id: "portfolio",
    title: "Portfolio Website",
    role: "Developer",
    tech: ["HTML", "CSS", "JavaScript"],
    details:
      "Created a personal portfolio site to show my projects, skills, and background. The site includes responsive layouts, smooth navigation, and interactive components.",
  },
  {
    id: "Handa AI",
    title: "AI Recommendation",
    role: "Developer",
    tech: ["JavaScript", "AI API"],
    details:
      "Built a HANDA AI that connects to an AI service, allowing users to ask for recommendations and receive intelligent responses.",
  },
];

function Projects() {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="projects">
      <h2>My Projects</h2>
      <p className="hint">Tap a project card to view more details.</p>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            className={`project-card ${activeId === project.id ? "expanded" : ""}`}
            onClick={() => setActiveId((current) => (current === project.id ? null : project.id))}
          >
            <div className="project-header">
              <h3>{project.title}</h3>
              <span className="project-role">{project.role}</span>
            </div>
            <p className="project-tech">{project.tech.join(" · ")}</p>
            {activeId === project.id && (
              <div className="project-details">
                <p>{project.details}</p>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Projects;
