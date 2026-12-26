import { me } from '../data';
export default function Home() {
  return (
    <section className="hero" id="home">
      <h1>{me.name}</h1>
      <p>{me.role}</p>
      <a className="button" href="#projects">See my projects</a> <a href="#contact">Contact me</a>
    </section>
  );
}
