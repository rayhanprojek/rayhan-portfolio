import './ProjectDetail.css'

import syntaxImage from '../assets/syntax.png'

function Syntaxbrew() {
  return (
    <main className="project-detail">

      {/* BACK */}
      <div className="project-detail-top">
        <a href="/#projects" className="back-button">
          ← Back to Projects
        </a>
      </div>


      {/* HERO */}
      <section className="project-detail-hero">

        <div className="project-detail-category">
          Company Profile · Web Development
        </div>

        <h1>Syntaxbrew</h1>

        <p className="project-detail-intro">
          A modern company profile website designed to introduce
          the company, showcase its services, and build a strong
          digital presence through a clean and engaging interface.
        </p>

      </section>


      {/* IMAGE */}
      <section className="project-detail-image">

        <img
          src={syntaxImage}
          alt="Syntaxbrew Website"
        />

      </section>


      {/* PROJECT INFORMATION */}
      <section className="project-detail-info">

        <div className="project-info-block">
          <span>Role</span>
          <h3>Web Developer</h3>
        </div>

        <div className="project-info-block">
          <span>Project Type</span>
          <h3>Company Profile Website</h3>
        </div>

        <div className="project-info-block">
          <span>Technologies</span>
          <h3>React.js · Vite · CSS</h3>
        </div>

        <div className="project-info-block">
          <span>Year</span>
          <h3>2025</h3>
        </div>

      </section>


      {/* ABOUT PROJECT */}
      <section className="project-description">

        <div className="description-label">
          About the Project
        </div>

        <div className="description-content">

          <h2>
            Creating a modern digital presence for Syntaxbrew.
          </h2>

          <p>
            Syntaxbrew is a company profile website created to
            introduce the company and present its services in a
            clear and modern digital experience.
          </p>

          <p>
            The website focuses on a clean visual presentation,
            structured content, responsive layouts, and intuitive
            navigation to make information easy to access for
            visitors.
          </p>

        </div>

      </section>


      {/* MY CONTRIBUTION */}
      <section className="project-description">

        <div className="description-label">
          My Contribution
        </div>

        <div className="description-content">

          <h2>
            Turning the concept into a functional website.
          </h2>

          <div className="project-features">

            <div className="feature-item">
              <span>01</span>

              <div>
                <h3>Front-End Development</h3>

                <p>
                  Developed the website interface and translated
                  the design concept into a functional web experience.
                </p>
              </div>
            </div>


            <div className="feature-item">
              <span>02</span>

              <div>
                <h3>Responsive Design</h3>

                <p>
                  Created responsive layouts that adapt to
                  desktop, tablet, and mobile screen sizes.
                </p>
              </div>
            </div>


            <div className="feature-item">
              <span>03</span>

              <div>
                <h3>Interactive Interface</h3>

                <p>
                  Added interactive elements and transitions
                  to create a more engaging browsing experience.
                </p>
              </div>
            </div>


            <div className="feature-item">
              <span>04</span>

              <div>
                <h3>Component Development</h3>

                <p>
                  Structured the website into reusable components
                  to make the code easier to maintain and develop.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* TECHNOLOGIES */}
      <section className="project-tech">

        <span>Technologies Used</span>

        <div className="tech-list">

          <div>React.js</div>
          <div>Vite</div>
          <div>JavaScript</div>
          <div>HTML</div>
          <div>CSS</div>

        </div>

      </section>


      {/* FOOTER */}
      <section className="project-detail-footer">

        <p>
          Want to explore more projects?
        </p>

        <a
          href="https://syntaxbrewweb.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="live-project-button"
        >
          Visit Live Website ↗
        </a>

      </section>

    </main>
  )
}

export default Syntaxbrew