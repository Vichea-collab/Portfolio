import SectionHeading from '../components/SectionHeading'

function SkillsSection({ skillGroups, strengths }) {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" title="Skills and tools">
          What I use day to day across frontend, backend, mobile, and data.
        </SectionHeading>

        <div className="skill-columns">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="strengths">
          <span>Also good at</span>
          {strengths.join(', ')}
        </p>
      </div>
    </section>
  )
}

export default SkillsSection
