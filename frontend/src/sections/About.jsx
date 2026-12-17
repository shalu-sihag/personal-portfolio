import {
  GraduationCap,
  Code2,
  Trophy,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import "./About.css";

const achievements = [
  {
    value: "150+",
    label: "LeetCode Problems",
    icon: Trophy,
  },
  {
    value: "8.89",
    label: "6-Semester Average SGPA",
    icon: GraduationCap,
  },
  {
    value: "2",
    label: "Internships",
    icon: Code2,
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-container">

        <div className="section-heading">

          <div>

            <h2 className="section-title">
              Turning ideas into
              <span>working software.</span>
            </h2>
          </div>
        </div>

        <div className="about-grid">

          {/* Main introduction */}
          <div className="about-main">

            <p className="about-lead">
              I'm <strong>Shalu Sihag</strong>, a Computer Science
              undergraduate and Software Engineer focused on
              full-stack web development.
            </p>

            <p className="about-text">
              I enjoy building responsive, API-driven applications
              using JavaScript, React.js, Node.js, Express.js,
              MongoDB, and MySQL. I like understanding how the
              pieces of an application connect — from the user
              interface to APIs, databases, authentication, and
              deployment.
            </p>

            <p className="about-text">
              Alongside development, I'm strengthening my
              problem-solving skills through Data Structures &
              Algorithms and building projects that turn what I
              learn into practical experience.
            </p>

            <div className="about-location">
              <MapPin size={15} />
              Hisar, Haryana, India
            </div>

          </div>

          {/* Achievements */}
          <div className="about-achievements">

            {achievements.map((item) => {
              const Icon = item.icon;

              return (
                <div className="achievement-card" key={item.label}>

                  <div className="achievement-icon">
                    <Icon size={19} />
                  </div>

                  <div>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>

                </div>
              );
            })}

          </div>

        </div>

        {/* Education */}
        <div className="education-card">

          <div className="education-icon">
            <GraduationCap size={24} />
          </div>

          <div className="education-info">
            <span>EDUCATION</span>

            <h3>
              B.Tech. in Computer Science & Engineering
            </h3>

            <p>
              Om Sterling Global University, Hisar
            </p>

            <small>
              2023 — 2027 · Expected
            </small>
          </div>

          <div className="education-score">
            <span>AVERAGE SGPA</span>
            <strong>8.89/10</strong>
          </div>

        </div>

        <div className="about-link-row">
          <a href="#projects">
            Explore my work
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;