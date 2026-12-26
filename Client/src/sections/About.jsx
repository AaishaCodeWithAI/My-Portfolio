
export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <span className="section-label">GET TO KNOW ME</span>
        <h2>About <span>Me</span></h2>
        <p>A little about my journey, interests, and goals.</p>
      </div>

      <div className="about-intro">
        <p>
          I'm an IT student who enjoys building useful things,
          solving technical problems, and continuously learning
          new technologies.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3>🎓 What I Study</h3>
          <p>
            I am pursuing a BCS.IT with Honors in Cyber Security
            and Network Technology. I am also learning Full Stack
            Web Development, focusing on JavaScript, React,
            Node.js, and database technologies.
          </p>
        </div>

        <div className="about-card">
          <h3>💻 What I Enjoy</h3>
          <p>
            I enjoy programming, web development, cybersecurity,
            ethical hacking, networking, and exploring AI.
            I love solving technical problems and building
            practical projects.
          </p>
        </div>

        <div className="about-card">
          <h3>🚀 What Role I Want</h3>
          <p>
            My goal is to build a career in Cybersecurity and
            Full Stack Development, gain real-world experience,
            and build secure, reliable, and meaningful technology.
          </p>
        </div>
      </div>

      <div className="cv-section">
        <h2>Explore My Resume</h2>
        <p>
          Learn more about my education, technical skills,
          projects, and professional journey.
        </p>

        <a className="button" href="/MyCV.pdf" download="MyCV.pdf">
          <i className="fa-solid fa-download"></i>
          Download My CV
        </a>
      </div>
    </section>
  );
}
