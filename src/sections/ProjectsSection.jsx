import SectionTitle from '../components/SectionTitle'

function ProjectsSection({ projects }) {
  return (
    <section className="section-band section-band-dark" id="projects">
      <div className="section-container">
        <div className="section-surface section-surface-dark projects-surface" data-reveal="fade-up">
          <SectionTitle
            eyebrow="Projects"
            title="Selected work across web, mobile, Java, and game development."
            description="These projects show how I adapt to different technical needs, product types, and implementation challenges."
            inverse
          />

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" data-reveal="fade-up" key={`${project.title}-${project.date}`}>
                <div className="project-meta">
                  <span>{project.date}</span>
                  <span>{project.subtitle}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-subtitle">
                  A project focused on practical problem-solving, user
                  experience, and implementation quality.
                </p>
                <ul>
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>

                {project.repoUrl ? (
                  <a
                    className="project-link"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View GitHub Repository
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
