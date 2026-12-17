import { useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  X,
  Pizza,
  BriefcaseBusiness,
  BrainCircuit,
  CheckCircle2,
  Circle,
  Clock3,
  Package,
  Search,
} from "lucide-react";

import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "Pizza Delivery",
    subtitle: "Full-Stack Application",
    description:
      "A full-stack pizza ordering platform with authentication, email verification, pizza customization, cart, orders, REST APIs, and admin/inventory management.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    category: "Full-Stack",
    github: "https://github.com/shalu-sihag",
    live: "#",
    visual: "pizza",
  },

  {
    number: "02",
    title: "InternFlow",
    subtitle: "Internship Management Platform",
    description:
      "A full-stack platform for managing internship opportunities, applications, and user workflows through a responsive React interface.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    category: "Full-Stack",
    github: "https://github.com/shalu-sihag",
    live: "#",
    visual: "internflow",
  },

  {
    number: "03",
    title: "AI Study Planner",
    subtitle: "AI-Powered Learning Platform",
    description:
      "An AI-powered study planning application designed to generate and manage personalized study schedules and learning workflows.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AI",
    ],
    category: "AI",
    github: "https://github.com/shalu-sihag",
    live: "#",
    visual: "planner",
  },
];

const categories = ["All", "Full-Stack", "AI"];


/* =========================================================
   PROJECT VISUALS
========================================================= */

function ProjectVisual({ type }) {
  if (type === "pizza") {
    return (
      <div className="project-visual pizza-visual">

        <div className="visual-glow" />

        <div className="pizza-dashboard">

          <div className="visual-topbar">
            <span className="visual-logo">
              PIZZA<span>+</span>
            </span>

            <span className="visual-cart">
              <Package size={13} />
              3
            </span>
          </div>

          <div className="pizza-main">

            <div className="pizza-illustration">
              <Pizza size={55} strokeWidth={1.2} />
            </div>

            <div>
              <span className="visual-small-label">
                TODAY'S SPECIAL
              </span>

              <strong>Farmhouse Pizza</strong>

              <span className="visual-price">
                ₹249
              </span>
            </div>

          </div>

          <div className="pizza-status">

            <span>
              <CheckCircle2 size={12} />
              Order confirmed
            </span>

            <span>
              <Clock3 size={12} />
              25 min
            </span>

          </div>

        </div>

      </div>
    );
  }


  if (type === "internflow") {
    return (
      <div className="project-visual internflow-visual">

        <div className="visual-glow" />

        <div className="intern-dashboard">

          <div className="visual-topbar">

            <span className="visual-logo">
              intern<span>flow</span>
            </span>

            <div className="visual-avatar">
              S
            </div>

          </div>

          <div className="intern-search">
            <Search size={12} />
            Search internships...
          </div>

          <div className="intern-stats">

            <div>
              <strong>24</strong>
              <span>Saved</span>
            </div>

            <div>
              <strong>08</strong>
              <span>Applied</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Interviews</span>
            </div>

          </div>

          <div className="intern-list">

            <div className="intern-item">
              <span className="intern-dot blue" />
              Frontend Intern
              <small>Applied</small>
            </div>

            <div className="intern-item">
              <span className="intern-dot purple" />
              Backend Intern
              <small>Saved</small>
            </div>

          </div>

        </div>

      </div>
    );
  }


  return (
    <div className="project-visual planner-visual">

      <div className="visual-glow" />

      <div className="planner-dashboard">

        <div className="visual-topbar">

          <span className="visual-logo">
            AI <span>PLANNER</span>
          </span>

          <BrainCircuit size={16} />

        </div>

        <div className="planner-greeting">
          <span>GOOD MORNING, SHALU</span>

          <strong>
            Your study plan
          </strong>
        </div>

        <div className="planner-progress">

          <div className="progress-heading">
            <span>Today's progress</span>
            <strong>72%</strong>
          </div>

          <div className="progress-bar">
            <span />
          </div>

        </div>

        <div className="planner-tasks">

          <div>
            <CheckCircle2 size={13} />
            Binary Search
          </div>

          <div>
            <CheckCircle2 size={13} />
            React Hooks
          </div>

          <div className="pending-task">
            <Circle size={13} />
            System Design
          </div>

        </div>

      </div>

    </div>
  );
}


/* =========================================================
   PROJECTS
========================================================= */

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
        (project) => project.category === activeCategory
      );

  return (
    <section className="projects-section" id="projects">

      <div className="section-container">

        {/* Heading */}

        <div className="section-heading">

          <div>

            <h2 className="section-title">
              Things I've
              <span>built.</span>
            </h2>

          </div>

        </div>


        {/* Filters */}

        <div className="project-filters">

          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>


        {/* Projects */}

        <div className="projects-grid">

          {filteredProjects.map((project) => (

            <article
              className="project-card"
              key={project.number}
              onClick={() =>
                setSelectedProject(project)
              }
            >

              <div className="project-card-top">

                <span className="project-category">
                  {project.category}
                </span>

                <ArrowUpRight
                  className="project-card-arrow"
                  size={18}
                />

              </div>


              {/* Custom project visual */}

              <ProjectVisual
                type={project.visual}
              />


              <div className="project-card-content">

                <p className="project-subtitle">
                  {project.subtitle}
                </p>

                <h3>
                  {project.title}
                </h3>

                <p className="project-description">
                  {project.description}
                </p>

              </div>


              <div className="project-technologies">

                {project.technologies.map(
                  (technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  )
                )}

              </div>


              <div className="project-card-footer">

                <span className="project-view">
                  View details
                  <ArrowUpRight size={14} />
                </span>

              </div>

            </article>

          ))}

        </div>


        {/* Project modal */}

        {selectedProject && (

          <div
            className="project-modal-overlay"
            onClick={() =>
              setSelectedProject(null)
            }
          >

            <div
              className="project-modal"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              <button
                className="modal-close"
                onClick={() =>
                  setSelectedProject(null)
                }
                aria-label="Close project details"
              >
                <X size={19} />
              </button>


              <span className="modal-category">
                {selectedProject.category}
              </span>


              <p className="modal-subtitle">
                {selectedProject.subtitle}
              </p>


              <h3>
                {selectedProject.title}
              </h3>


              <p className="modal-description">
                {selectedProject.description}
              </p>


              <div className="modal-tech">

                <p>TECHNOLOGIES</p>

                <div>

                  {selectedProject.technologies.map(
                    (technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    )
                  )}

                </div>

              </div>


              <div className="modal-actions">

                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                >

                  <span className="modal-github-icon">
                    GH
                  </span>

                  GitHub

                  <ArrowUpRight size={15} />

                </a>


                {selectedProject.live !== "#" && (

                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                  >

                    <ExternalLink size={16} />

                    Live Demo

                    <ArrowUpRight size={15} />

                  </a>

                )}

              </div>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}

export default Projects;
