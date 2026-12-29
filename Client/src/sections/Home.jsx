
import { me } from '../data';

export default function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <h1>{me.name}</h1>
          <p>{me.role}</p>

          <div className="hero-buttons">
            <a className="button" href="#projects">
              See my projects
            </a>

            <a className="button secondary" href="#contact">
              Contact me
            </a>
          </div>
        </div>

        <div className="profile-photo">
          <img src="/profile.png" alt="My profile" />
        </div>
      </div>
    </section>
  );
}
