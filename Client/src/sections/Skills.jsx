import { skills } from '../data';
export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <h2>Skills</h2>
      {Object.entries(skills).map(([group, list]) => (
        <div key={group}><h3>{group}</h3>{list.map(s => <mark key={s}>{s}</mark>)}</div>
      ))}
    </section>
  );
}
