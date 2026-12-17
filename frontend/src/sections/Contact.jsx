import {
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import "./Contact.css";

const contactLinks = [
  {
    label: "EMAIL",
    value: "shalusihag29@gmail.com",
    href: "mailto:shalusihag29@gmail.com",
    icon: Mail,
  },
  {
    label: "GITHUB",
    value: "github.com/shalu-sihag",
    href: "https://github.com/shalu-sihag",
    icon: null,
    badge: "GH",
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/shalu-sihag",
    href: "https://linkedin.com/in/shalu-sihag",
    icon: null,
    badge: "in",
  },
];

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-container">

        <div className="contact-glow"></div>

        <div className="contact-content">

          <h2>
            Let's build something
            <span>worth talking about.</span>
          </h2>

          <p className="contact-description">
            I'm always interested in discussing new projects,
            development opportunities, and ideas that can turn
            into something useful.
          </p>

          <div className="contact-links">

            {contactLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  href={item.href}
                  className="contact-card"
                  key={item.label}
                  target={item.label !== "EMAIL" ? "_blank" : undefined}
                  rel={item.label !== "EMAIL" ? "noreferrer" : undefined}
                >
                  <div className="contact-icon">
                    {Icon ? (
                      <Icon size={20} />
                    ) : (
                      <span className="social-icon">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="contact-card-info">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>

                  <ArrowUpRight
                    className="contact-arrow"
                    size={18}
                  />
                </a>
              );
            })}

          </div>

          <div className="contact-location">
            <MapPin size={15} />
            <span>Hisar, Haryana, India</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;