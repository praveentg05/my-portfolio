
import React from "react";
import "./Projects.css";

function Projects() {

  const projects = [
    {
      title: "Doggie Zen & Den",
      category: "Business Website",
      image: "/images/dog.jpg",
      description:
        "A professional website designed to showcase services, information and business offerings.",
      technologies: ["Next.js", "HTML5", "CSS3", "JavaScript"],
      link: "https://www.doggiezenandden.com/"
    },
    {
      title: "Nelson Auto Care",
      category: "Business Website",
      image: "/images/service-maintenance.webp",
      description:
        "A business website presenting automotive services and information through a responsive layout.",
      technologies: ["Next.js", "HTML5", "CSS3", "JavaScript"],
      link: "https://www.nelsonautocare.com/"
    },
    {
      title: "Kimbles Crete",
      category: "Business Website",
      image: "/images/about-entry.avif",
      description:
        "A professional website showcasing business services with a user-friendly website experience.",
      technologies: ["Next.js", "HTML5", "CSS3", "JavaScript"],
      link: "https://www.kimblescrete.com/"
    },
    {
      title: "Buckys Rental",
      category: "Rental Website",
      image: "/images/Tidewater_Gallery.jpg",
      description:
        "A rental website with responsive layouts and user-friendly navigation.",
      technologies: ["WordPress", "Elementor", "CSS", "JavaScript"],
      link: "https://buckysrentals.com/"
    },
    {
      title: "Smouse Bros",
      category: "Business Website",
      image: "/images/Concrete-Lifting-and-Leveling.webp",
      description:
        "A business website featuring service-area navigation and customized website functionality.",
      technologies: ["WordPress", "Elementor", "JavaScript", "CSS"],
      link: "https://www.smousebros.com/"
    },
    {
      title: "Kratt Lumber",
      category: "Business Website",
      image: "/images/Building-the-Coulee-Region.jpg",
      description:
        "A professional website showcasing lumber products, services and Infinity window solutions.",
      technologies: ["WordPress", "Elementor", "CSS", "HTML"],
      link: "https://www.krattlumber.com/"
    }
  ];

  return (
    <section className="projects" id="projects">

      <div className="projects-container">

        <p className="section-subtitle">MY WORK</p>

        <h2 className="section-title">
          Recent <span>Projects</span>
        </h2>

        <p className="projects-description">
          Here are some projects that showcase my
          frontend development experience and skills.
        </p>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <div
  className="project-image"
  style={{
    backgroundImage: `url(${project.image})`
  }}
>
  <span>{project.title}</span>
</div>

              <div className="project-content">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Live Website →
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
