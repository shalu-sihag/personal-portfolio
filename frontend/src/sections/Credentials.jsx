import {
  Award,
  FileCheck2,
  GraduationCap,
  Star,
  ArrowUpRight,
} from "lucide-react";

import "./Credentials.css";

const credentials = [
  {
    type: "INTERNSHIP CERTIFICATE",
    title: "Web Development & Designing Internship",
    organization: "Oasis Infobyte",
    date: "2026",
    icon: FileCheck2,
    accent: "purple",
    link: "#",
  },
  {
    type: "INTERNSHIP CERTIFICATE",
    title: "Web Development Internship",
    organization: "SkillCraft Technology",
    date: "2025",
    icon: FileCheck2,
    accent: "blue",
    link: "#",
  },
  {
    type: "LETTER OF RECOMMENDATION",
    title: "Internship Letter of Recommendation",
    organization: "Oasis Infobyte",
    date: "2026",
    icon: Award,
    accent: "cyan",
    link: "#",
  },
  {
    type: "LETTER OF RECOMMENDATION",
    title: "Internship Letter of Recommendation",
    organization: "SkillCraft Technology",
    date: "2025",
    icon: Award,
    accent: "pink",
    link: "#",
  },
  {
    type: "APPRECIATION",
    title: "Internship Appreciation",
    organization: "SkillCraft Technology",
    date: "2025",
    icon: Star,
    accent: "orange",
    link: "#",
  },
  {
    type: "WORKSHOP",
    title: "MS Excel & Python using AI",
    organization: "IECS",
    date: "2026",
    icon: GraduationCap,
    accent: "green",
    link: "#",
  },
];

function Credentials() {
  return (
    <section className="credentials-section" id="credentials">
      <div className="section-container">

        <div className="credentials-heading">
          <p className="section-label">
            CREDENTIALS & RECOGNITION
          </p>

          <h2 className="section-title">
            Proof of my
            <span>learning & experience.</span>
          </h2>

          <p className="credentials-intro">
            Certifications, recommendations, and professional
            recognition collected through internships and learning
            experiences.
          </p>
        </div>

        <div className="credentials-grid">

          {credentials.map((credential) => {
            const Icon = credential.icon;

            return (
              <article
                className={`credential-card ${credential.accent}`}
                key={`${credential.type}-${credential.organization}`}
              >

                <div className="credential-top">

                  <div className="credential-icon">
                    <Icon size={22} />
                  </div>

                  <span className="credential-type">
                    {credential.type}
                  </span>

                  <span className="credential-date">
                    {credential.date}
                  </span>

                </div>

                <div className="credential-content">

                  <h3>{credential.title}</h3>

                  <p>{credential.organization}</p>

                </div>

                <a
                  href={credential.link}
                  className="credential-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  View credential
                  <ArrowUpRight size={16} />
                </a>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Credentials;