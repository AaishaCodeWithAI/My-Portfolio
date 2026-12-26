import { education, certificates } from '../data';
export default function Education() {
  return (
    <section className="education-section" id="education">
      <h2>Education</h2>
      {education.map(e => <article key={e.title}><h3>{e.title}</h3><p>{e.place}, {e.years}</p></article>)}
      <h2>Certificates</h2>
      <ul>{certificates.map(c => <li key={c}>{c}</li>)}</ul>
    </section>
  );
}
