import React from "react";

function Projects() {
  const projects = [
    {
      title: "Online Learning Platform",
      description: "A comprehensive e-learning platform with interactive courses, video tutorials, and progress tracking. Features user authentication and responsive design.",
      technologies: ["HTML", "CSS", "JavaScript"],
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "EOTC Web Application",
      description: "A modern web application for the Ethiopian Orthodox Tewahedo Church with event management, sermon archives, and community features.",
      technologies: ["HTML", "CSS", "JavaScript"],
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "EOTC Official Website",
      description: "Official website for religious organization with multimedia content, event calendar, and donation system.",
      technologies: ["HTML", "CSS", "JavaScript"],
      demoLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <p>Here are some of my recent projects that showcase my skills and experience.</p>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            
            <div className="tech-stack">
              {project.technologies.map((tech, techIndex) => (
                <span key={techIndex} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="project-links">
              <a 
                href={project.demoLink} 
                className="project-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </a>
              <a 
                href={project.githubLink} 
                className="project-link secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;