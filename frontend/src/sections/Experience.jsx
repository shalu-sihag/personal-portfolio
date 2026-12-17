import {
  BriefcaseBusiness,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import "./Experience.css";

const experiences = [
  {
    number: "01",
    company: "Oasis Infobyte",
    role: "Web Development & Designing Intern",
    date: "08/2026 — 09/2026",
    type: "INTERNSHIP",
    description:
      "Developed and deployed a full-stack Pizza Delivery application using React.js, Node.js, Express.js, and MongoDB.",
    highlights: [
      "JWT authentication & email verification",
      "REST APIs & MongoDB integration",
      "Cart, orders & pizza customization",
      "Admin & inventory management",
      "Git & GitHub version control",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },

  {
    number: "02",
    company: "SkillCraft Technology",
    role: "Web Development Intern",
    date: "07/2025",
    type: "INTERNSHIP",
    description:
      "Developed responsive web interfaces using React.js, JavaScript, HTML, and CSS with reusable components.",
    highlights: [
      "Responsive React interfaces",
      "Reusable components",
      "REST API integration",
      "Frontend-backend integration",
      "Git & GitHub",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-container">

        <div className="section-heading">
          <div>

            <h2 className="section-title">
              Where I've
              <span>worked.</span>
            </h2>
          </div>
        </div>

        <div className="experience-timeline">

          <div className="timeline-line"></div>

          {experiences.map((experience) => (
            <article
              className="experience-item"
              key={experience.number}
            >

              <div className="timeline-marker">
                <span></span>
              </div>

              <div className="experience-number">
                {experience.number}
              </div>

              <div className="experience-card">

                <div className="experience-card-header">

                  <div>
                    <span className="experience-type">
                      {experience.type}
                    </span>

                    <h3>{experience.company}</h3>

                    <p className="experience-role">
                      {experience.role}
                    </p>
                  </div>

                  <div className="experience-date">
                    <CalendarDays size={14} />
                    {experience.date}
                  </div>

                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <div className="experience-bottom">

                  <ul className="experience-highlights">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>
                        <span></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="experience-tech">
                    {experience.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                </div>

              </div>

            </article>
          ))}

        </div>

        <div className="experience-footer">
          <BriefcaseBusiness size={18} />

          <span>
            Building experience one project at a time.
          </span>

          <a href="#projects">
            View projects
            <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Experience;