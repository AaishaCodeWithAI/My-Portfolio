
import { skills } from '../data';

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <h2>Skills</h2>

      {Object.entries(skills).map(([group, list]) => (
        <div className="skill-category" key={group}>
          <h3>{group}</h3>

          <div className="skills-grid">
            {list.map((skill) => (
              <div className="skill-item" key={skill.name}>
                <div className="skill-info">
                  <span className="skill-name">
                    {skill.name}
                  </span>

                  <span className="skill-level">
                    {skill.level}
                  </span>
                </div>

                <div
                  className="skill-bar"
                  role="progressbar"
                  aria-label={`${skill.name} skill level`}
                  aria-valuenow={skill.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="skill-progress"
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
