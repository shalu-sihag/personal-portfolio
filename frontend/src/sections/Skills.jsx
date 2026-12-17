import {
  Code2,
  Database,
  Globe,
  Server,
  Brain,
  GitBranch,
  Braces,
  Terminal,
  Layers3,
} from "lucide-react";

import "./Skills.css";

const skills = [
  {
    name: "JavaScript",
    category: "Language",
    icon: Braces,
    color: "purple",
    size: "large",
  },
  {
    name: "Python",
    category: "Language",
    icon: Terminal,
    color: "blue",
    size: "medium",
  },
  {
    name: "React",
    category: "Frontend",
    icon: Code2,
    color: "cyan",
    size: "large",
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: Server,
    color: "green",
    size: "medium",
  },
  {
    name: "Express",
    category: "Backend",
    icon: Layers3,
    color: "pink",
    size: "medium",
  },
  {
    name: "MongoDB",
    category: "Database",
    icon: Database,
    color: "emerald",
    size: "large",
  },
  {
    name: "MySQL",
    category: "Database",
    icon: Database,
    color: "orange",
    size: "small",
  },
  {
    name: "HTML",
    category: "Frontend",
    icon: Globe,
    color: "red",
    size: "small",
  },
  {
    name: "CSS",
    category: "Frontend",
    icon: Globe,
    color: "yellow",
    size: "small",
  },
  {
    name: "Git",
    category: "Tools",
    icon: GitBranch,
    color: "orange",
    size: "medium",
  },
  {
    name: "C",
    category: "Language",
    icon: Code2,
    color: "blue",
    size: "small",
  },
  {
    name: "DSA",
    category: "Core",
    icon: Brain,
    color: "purple",
    size: "large",
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-container">

        <div className="section-heading">

          <div>

            <h2 className="section-title">
              Technologies I
              <span>work with.</span>
            </h2>
          </div>
        </div>

        <div className="skills-visual">

          <div className="skills-center">
            <div className="skills-center-ring"></div>

            <div className="skills-center-content">
              <span>STACK</span>
              <strong>SKILLS</strong>
              <small>BUILD · LEARN · GROW</small>
            </div>
          </div>

          <div className="skills-orbit orbit-one"></div>
          <div className="skills-orbit orbit-two"></div>

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div
                key={skill.name}
                className={`skill-bubble skill-${skill.size} skill-${skill.color} bubble-${index + 1}`}
              >
                <Icon size={skill.size === "large" ? 22 : 18} />

                <span>{skill.name}</span>

                <small>{skill.category}</small>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Skills;