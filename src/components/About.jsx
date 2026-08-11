import './About.css'
import profileImage from '../assets/profile.jpg'

function About() {
  const skills = [
    'React.js',
    'Laravel',
    'Next.js',
    'JavaScript',
    'Bootstrap',
    'MySQL',
    'Figma',
    'Photoshop',
  ]

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-content">

          <h2>Meet Rayhan</h2>

          <p className="about-description">
            I'm Rayhan, a Web Developer focused on building modern,
            responsive, and engaging digital experiences. With a background
            in both web development and visual design, I combine clean code
            with thoughtful interfaces to create websites that are functional
            and visually compelling.
          </p>

          <div className="about-line"></div>

          <div className="about-skills">
            {skills.map((skill) => (
              <span className="about-skill" key={skill}>
                {skill}
              </span>
            ))}
          </div>

          <div className="about-line"></div>

          <div className="about-info">

            <div>
              <span>Role</span>
              <strong>Web Developer</strong>
            </div>

            <div>
              <span>Experience</span>
              <strong>Freelance</strong>
            </div>

            <div>
              <span>Focus</span>
              <strong>Front End Developer</strong>
            </div>

            <div>
              <span>Based in</span>
              <strong>Indonesia</strong>
            </div>

          </div>

        </div>

        <div className="about-visual">

  <img
    src={profileImage}
    alt="Rayhan - Web Developer"
    className="about-photo"
  />

  <div className="about-photo-overlay"></div>

  <div className="about-visual-content">
    <span>WEB</span>
    <strong>DEVELOPER</strong>
  </div>

</div>

      </div>
    </section>
  )
}

export default About