import profileImage from '../assets/pic.png'
import SectionHeading from '../components/SectionHeading'

function AboutSection({ profile, workingPrinciples, timeline, languages }) {
  return (
    <section className="section section-raised" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <figure className="portrait">
          <div className="portrait-halo" aria-hidden="true" />
          <img src={profileImage} alt={`Portrait of ${profile.name}`} width="280" height="552" />
          <figcaption>
            {profile.name}, {profile.location}
          </figcaption>
        </figure>

        <div className="about-copy">
          <SectionHeading id="about-title" title="About me">
            {profile.summary}
          </SectionHeading>

          <p className="about-text">
            I like working across the whole product: interface design, frontend
            implementation, backend logic, and mobile experiences. What I care about most
            is building things that are clear, reliable, and useful once real people start
            using them.
          </p>

          <ul className="principle-list">
            {workingPrinciples.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="about-meta">
            <div>
              <h3>Education and experience</h3>
              <ol className="timeline">
                {timeline.map((item) => (
                  <li key={item.title}>
                    <time>{item.date}</time>
                    <strong>{item.title}</strong>
                    <span>{item.meta}</span>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3>Languages</h3>
              <dl className="language-list">
                {languages.map((language) => (
                  <div key={language.name}>
                    <dt>{language.name}</dt>
                    <dd>{language.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
