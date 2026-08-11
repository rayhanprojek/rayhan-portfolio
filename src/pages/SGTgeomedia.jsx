import './ProjectDetail.css'

import sgtImage from '../assets/project-sgt.jpg'

function SGTGeomedia() {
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

        <h1>SGTGeomedia</h1>

        <p className="project-detail-intro">
          A modern company profile website designed to present
          SGTGeomedia's services, company information, and digital
          content through a clean and responsive web experience.
        </p>

      </section>

      {/* IMAGE */}
      <section className="project-detail-image">
        <img
          src={sgtImage}
          alt="SGTGeomedia Website"
        />
      </section>

      {/* INFORMATION */}
      <section className="project-detail-info">

        <div className="project-info-block">
          <span>Role</span>
          <h3>Front-End Developer</h3>
        </div>

        <div className="project-info-block">
          <span>Project Type</span>
          <h3>Company Profile Website</h3>
        </div>

        <div className="project-info-block">
          <span>Technologies</span>
          <h3>PHP · Bootstrap · Laravel API</h3>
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
            Building a digital presence for SGTGeomedia.
          </h2>

          <p>
            SGTGeomedia is a company website developed to provide
            information about the company, its services, and digital
            content in a structured and accessible way.
          </p>

          <p>
            I worked on the front-end implementation, translating
            the visual design into a responsive website and connecting
            the interface with data provided through a Laravel API.
          </p>

        </div>

      </section>

      {/* WHAT I DID */}
      <section className="project-description">

        <div className="description-label">
          My Contribution
        </div>

        <div className="description-content">

          <h2>
            From interface to implementation.
          </h2>

          <div className="project-features">

            <div className="feature-item">
              <span>01</span>
              <div>
                <h3>Front-End Development</h3>
                <p>
                  Developed responsive website interfaces using
                  PHP and Bootstrap.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <span>02</span>
              <div>
                <h3>API Integration</h3>
                <p>
                  Connected website components with data provided
                  through Laravel API.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <span>03</span>
              <div>
                <h3>Responsive Design</h3>
                <p>
                  Ensured the website works properly across
                  desktop, tablet, and mobile devices.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <span>04</span>
              <div>
                <h3>Website Development</h3>
                <p>
                  Translated the provided design and requirements
                  into functional web pages.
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
          <div>PHP</div>
          <div>Bootstrap</div>
          <div>Laravel API</div>
          <div>JavaScript</div>
          <div>HTML</div>
          <div>CSS</div>
        </div>

      </section>

      {/* LIVE WEBSITE */}
      <section className="project-detail-footer">

        <p>
          Want to explore the project?
        </p>

        <a
          href="https://www.sgtgeomedia.com/"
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

export default SGTGeomedia