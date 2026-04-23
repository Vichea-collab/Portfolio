import SectionTitle from '../components/SectionTitle'

function SkillsSection({ skillGroups, timeline, achievements }) {
  return (
    <section className="section-band section-band-light" id="skills">
      <div className="section-container split-grid skills-layout">
        <article className="section-surface content-card" data-reveal="fade-up">
          <SectionTitle
            eyebrow="Skills"
            title="Technical strengths organized into reusable sections."
            description="Content now lives separately from layout, which makes the portfolio easier to evolve."
          />

          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" data-reveal="fade-up" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </article>

        <aside className="section-surface sidebar-card" data-reveal="fade-left">
          <SectionTitle
            eyebrow="Background"
            title="Education, highlights, and language skills."
          />

          <div className="timeline-list">
            {timeline.map((item) => (
              <article className="timeline-card" data-reveal="fade-up" key={`${item.title}-${item.date}`}>
                <span className="timeline-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p className="timeline-meta">{item.meta}</p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <article className="achievement-card" data-reveal="fade-up">
            <h3>Highlights</h3>
            <ul>
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </aside>
      </div>
    </section>
  )
}

export default SkillsSection
