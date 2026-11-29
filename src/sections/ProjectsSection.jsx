import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'

function ProjectsSection({ projects, kinds }) {
  const [kind, setKind] = useState('All')
  const [openTitle, setOpenTitle] = useState(projects[0]?.title)

  const visibleProjects = kind === 'All' ? projects : projects.filter((project) => project.kind === kind)

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-header">
          <SectionHeading id="work-title" title="Selected work">
            Company, school, and personal projects across web, mobile, Java, and games. Open
            any project for details and links to live sites or source code where available.
          </SectionHeading>

          <div className="filter-group" role="group" aria-label="Filter projects by type">
            {kinds.map((item) => (
              <button
                aria-pressed={kind === item}
                className="filter-chip"
                key={item}
                onClick={() => setKind(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="work-count" aria-live="polite">
          Showing {visibleProjects.length} of {projects.length} projects
        </p>

        <ul className="project-list">
          {visibleProjects.map((project) => {
            const isOpen = openTitle === project.title
            const panelId = `project-${project.title.toLowerCase().replace(/\s+/g, '-')}`

            return (
              <li className={`project${isOpen ? ' is-open' : ''}`} key={project.title}>
                <h3>
                  <button
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    className="project-toggle"
                    onClick={() => setOpenTitle(isOpen ? null : project.title)}
                    type="button"
                  >
                    <span className="project-title">{project.title}</span>
                    <span className="project-subtitle">{project.subtitle}</span>
                    <span className="project-date">{project.date}</span>
                    <span className="project-icon" aria-hidden="true" />
                  </button>
                </h3>

                <div className="project-panel" id={panelId} hidden={!isOpen}>
                  <ul className="project-details">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>

                  <div className="project-footer">
                    <ul className="tag-list" aria-label="Tools and scope">
                      {project.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>

                    {project.siteUrl || project.repoUrl ? (
                      <div className="project-links">
                        {project.siteUrl ? (
                          <a className="text-link" href={project.siteUrl} target="_blank" rel="noreferrer">
                            Open live website
                          </a>
                        ) : null}
                        {project.repoUrl ? (
                          <a className="text-link" href={project.repoUrl} target="_blank" rel="noreferrer">
                            View code on GitHub
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default ProjectsSection
