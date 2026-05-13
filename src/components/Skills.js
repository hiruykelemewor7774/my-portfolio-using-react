import React, { useState, useEffect } from "react";

function Skills() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const technicalSkills = [
    { name: "React", level: 85, category: "Frontend" },
    { name: "JavaScript", level: 90, category: "Frontend" },
    { name: "HTML/CSS", level: 95, category: "Frontend" },
    { name: "Git", level: 80, category: "Tools" },
    { name: "Responsive Design", level: 88, category: "Frontend" },
    { name: "Web Accessibility", level: 75, category: "Frontend" }
  ];

  const additionalSkills = [
    "Problem Solving", "Team Collaboration", "UI/UX Design", 
    "Agile Development", "Code Optimization", "Testing"
  ];

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <p>My technical expertise and professional competencies</p>
      
      <div className="skills-container">
        <div className="skills-grid">
          {technicalSkills.map((skill, index) => (
            <div 
              key={index} 
              className={`skill-item ${isVisible ? 'animate-in' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="skill-name">{skill.name}</div>
              <div className="skill-category">{skill.category}</div>
              <div className="skill-level">
                <div 
                  className="skill-progress" 
                  style={{ 
                    width: isVisible ? `${skill.level}%` : '0%',
                    transition: `width 1s ease-in-out ${index * 100}ms`
                  }}
                ></div>
              </div>
              <div className="skill-percentage">{skill.level}%</div>
            </div>
          ))}
        </div>

        <div className="additional-skills">
          <h3>Additional Skills</h3>
          <ul className="skills-list">
            {additionalSkills.map((skill, index) => (
              <li 
                key={index}
                className={isVisible ? 'animate-in' : ''}
                style={{ animationDelay: `${600 + index * 50}ms` }}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;