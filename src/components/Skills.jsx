
import React from "react";
import "./Skills.css";

function Skills() {

  const skills = [
    { name: "HTML5", level: "Advanced", icon: "🌐" },
    { name: "CSS3", level: "Advanced", icon: "🎨" },
    { name: "JavaScript", level: "Advanced", icon: "⚡" },
    { name: "React.js", level: "Advanced", icon: "⚛️" },
    { name: "WordPress", level: "Advanced", icon: "📝" },
    { name: "Elementor", level: "Advanced", icon: "🛠️" },
    { name: "jQuery", level: "Advanced", icon: "💻" },
    { name: "Bootstrap", level: "Advanced", icon: "📱" },
    { name: "Tailwind CSS", level: "Advanced", icon: "🎯" },
    { name: "Git & GitHub", level: "Advanced", icon: "🔧" }
  ];

  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <p className="section-subtitle">MY EXPERTISE</p>

        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>

        <p className="skills-description">
          Technologies and tools I use to build
          modern, responsive and user-friendly websites.
        </p>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-icon">
                {skill.icon}
              </div>

              <h3>{skill.name}</h3>

              <p>{skill.level}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
