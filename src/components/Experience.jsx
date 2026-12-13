
import React from "react";
import "./Experience.css";

function Experience() {

  const experiences = [
    {
      role: "Frontend Developer",
      company: "Webstix Private Limited",
      duration: "Present",
      description: [
        "Designed and implemented responsive user interfaces for web applications, ensuring seamless cross-browser and cross-device experiences.",
        "Built interactive UI components using React.js, Next.js, Node.js, JavaScript, and jQuery, improving user engagement and application performance.",
        "Maintained a clean, semantic HTML5 and CSS3 codebase following best practices for readability and maintainability.",
        "Collaborated with backend developers to integrate REST APIs and ensure smooth data flow between frontend and backend systems, using Node.js for server-side logic and middleware.",
        "Optimized web application performance, including load times and resource efficiency, using best-practice techniques.",
        "Leveraged AI tools (ChatGPT, Claude, Google Gemini) to accelerate development, improve code quality, and auto-generate documentation."
      ]
    }
  ];

  return (
    <section className="experience" id="experience">

      <div className="experience-container">

        <p className="section-subtitle">MY JOURNEY</p>

        <h2 className="section-title">
          Work <span>Experience</span>
        </h2>

        <p className="experience-description">
          My professional journey and experience
          in frontend development.
        </p>

        <div className="experience-timeline">

          {experiences.map((item, index) => (
            <div className="experience-card" key={index}>

              <div className="timeline-dot"></div>

              <div className="experience-content">

                <span className="experience-duration">
                  {item.duration}
                </span>

                <h3>{item.role}</h3>

                <h4>{item.company}</h4>

                <ul>
                  {item.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Experience;
