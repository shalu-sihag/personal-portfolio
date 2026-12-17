import {
  ArrowUpRight,
  Download,
  Code2,
  Database,
  Layers3,
  Sparkles,
} from "lucide-react";

import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-background">
        <div className="hero-grid"></div>
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>
      </div>

      <div className="hero-container">

        {/* LEFT SIDE */}

        <div className="hero-main">

          <div className="hero-eyebrow">
            <span className="eyebrow-line"></span>
            <span>SOFTWARE ENGINEER</span>
            <span className="eyebrow-dot">•</span>
            <span>FULL-STACK DEVELOPER</span>
          </div>

          <h1 className="hero-heading">
            I build
            <span>digital products</span>
            that actually work.
          </h1>

          <p className="hero-description">
            I'm <strong>Shalu Sihag</strong>, a Computer Science
            undergraduate focused on building responsive,
            API-driven applications and turning ideas into
            practical software.
          </p>

          <div className="hero-tech-line">
            <span>React</span>
            <i>·</i>
            <span>Node.js</span>
            <i>·</i>
            <span>Express</span>
            <i>·</i>
            <span>MongoDB</span>
            <i>·</i>
            <span>MySQL</span>
          </div>

          <div className="hero-actions">

            <a href="#projects" className="hero-primary-btn">
              Explore my work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              className="hero-secondary-btn"
              download
            >
              Download resume
              <Download size={17} />
            </a>

          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="hero-profile-card">

          <div className="profile-card-top">

            <div className="profile-avatar">
              SS
            </div>

            <div>
              <p>SHALU SIHAG</p>
              <span>Software Engineer</span>
            </div>

            <Sparkles
              className="profile-spark"
              size={19}
            />

          </div>


          <div className="profile-card-line"></div>


          <div className="profile-stats">

            <div className="profile-stat">
              <strong>150+</strong>
              <span>DSA Problems</span>
            </div>

            <div className="profile-stat">
              <strong>3+</strong>
              <span>Full-Stack Projects</span>
            </div>

          </div>


          <div className="profile-card-line"></div>


          <div className="profile-stack">

            <p>CURRENT STACK</p>

            <div className="stack-items">

              <div className="stack-item">
                <Code2 size={16} />
                <span>React</span>
              </div>

              <div className="stack-item">
                <Layers3 size={16} />
                <span>Node.js</span>
              </div>

              <div className="stack-item">
                <Database size={16} />
                <span>MongoDB</span>
              </div>

            </div>

          </div>


          <div className="profile-card-footer">
            <span className="status-dot"></span>
            Open to opportunities
          </div>

        </div>

      </div>


      <div className="hero-bottom">

        <span>SCROLL TO EXPLORE</span>

        <div className="hero-bottom-line"></div>

        <span>01</span>

      </div>

    </section>
  );
}

export default Hero;