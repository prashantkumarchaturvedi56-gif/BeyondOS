
import {
  profile,
  projects,
  skills,
  certifications
} from "./PortfolioData";

function About() {
  return (
    <div className="identity-card">

      <div className="identity-avatar">
        PC
      </div>

      <div className="identity-details">

        <div className="output-label">
          DEVELOPER IDENTITY
        </div>

        <h2>{profile.name}</h2>

        <p className="identity-role">
          {profile.role}
        </p>

        <p>🎓 {profile.education}</p>
        <p>🏫 {profile.college}</p>
        <p>📍 {profile.location}</p>

        <p className="identity-bio">
          {profile.bio}
        </p>

        <a
          className="portfolio-link"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore GitHub ↗
        </a>

      </div>

    </div>
  );
}

function Projects() {
  return (
    <div className="rich-output">

      <div className="output-label">
        [ OK ] PROJECT DIRECTORY LOADED
      </div>

      <div className="project-grid">

        {projects.map(project => (
          <article
            className="project-card"
            key={project.id}
          >

            <div className="project-top">
              <span className="project-icon">
                {project.icon}
              </span>

              <span className="project-number">
                /{project.id}
              </span>
            </div>

            <span className="project-category">
              {project.category}
            </span>

            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <div className="technology-tags">

              {project.technologies.map(tech => (
                <span key={tech}>{tech}</span>
              ))}

            </div>

            {project.github ? (
              <a
                className="portfolio-link"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Repository ↗
              </a>
            ) : (
              <span className="private-project">
                Repository link unavailable
              </span>
            )}

          </article>
        ))}

      </div>

    </div>
  );
}

function Skills() {
  return (
    <div className="rich-output">

      <div className="output-label">
        [ OK ] TECHNOLOGY ARSENAL LOADED
      </div>

      <div className="skills-grid">

        {Object.entries(skills).map(
          ([category, technologies]) => (
            <div
              className="skill-card"
              key={category}
            >

              <h3>{category}</h3>

              <div className="technology-tags">

                {technologies.map(tech => (
                  <span key={tech}>{tech}</span>
                ))}

              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
}

function Certifications() {
  return (
    <div className="rich-output">

      <div className="output-label">
        [ OK ] CERTIFICATION VAULT LOADED
      </div>

      <div className="project-grid">

        {certifications.map(cert => (
          <div
            className="certificate-card"
            key={cert.shortName}
          >

            <span className="certificate-icon">
              {cert.icon}
            </span>

            <div className="certificate-issuer">
              {cert.issuer}
            </div>

            <h2>{cert.shortName}</h2>

            <p>{cert.name}</p>

            <span className="credential-label">
              PROFESSIONAL CERTIFICATION
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}

function Contact() {
  return (
    <div className="rich-output">

      <div className="output-label">
        COMMUNICATION CHANNELS
      </div>

      <div className="contact-links">

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>

        {profile.linkedin && (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        )}

        {profile.email && (
          <a href={`mailto:${profile.email}`}>
            Send Email ↗
          </a>
        )}

      </div>

    </div>
  );
}

function Resume() {
  return (
    <div className="rich-output">

      <div className="output-label">
        DEVELOPER RESUME
      </div>

      {profile.resume ? (
        <a
          className="portfolio-link"
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Resume ↗
        </a>
      ) : (
        <p>Resume is not available yet.</p>
      )}

    </div>
  );
}

export default function PortfolioOutput({ type }) {
  switch (type) {
    case "about":
      return <About />;

    case "projects":
      return <Projects />;

    case "skills":
      return <Skills />;

    case "certs":
      return <Certifications />;

    case "contact":
      return <Contact />;

    case "resume":
      return <Resume />;

    default:
      return null;
  }
}
