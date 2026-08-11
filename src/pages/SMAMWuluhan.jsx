import './ProjectDetail.css'

import smamImage from '../assets/project-smam.jpg'

function SMAMWuluhan() {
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
          School Website · Web Development
        </div>

        <h1>SMAM 2 Wuluhan</h1>

        <p className="project-detail-intro">
          A school website developed to provide accessible information
          about the school, programs, activities, news, and other
          important information for students, parents, and visitors.
        </p>

      </section>


      {/* IMAGE */}
      <section className="project-detail-image">

        <img
          src={smamImage}
          alt="SMAM 2 Wuluhan Website"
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
          <h3>School Website</h3>
        </div>

        <div className="project-info-block">
          <span>Technologies</span>
          <h3>Laravel · Bootstrap · MySQL</h3>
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
            A digital platform for SMAM 2 Wuluhan.
          </h2>

          <p>
            SMAM 2 Wuluhan is a school website developed to help
            the school present its profile, programs, activities,
            news, announcements, and other information through a
            centralized digital platform.
          </p>

          <p>
            The website was built with Laravel and Bootstrap,
            providing a responsive interface that can be accessed
            from desktop and mobile devices.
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
            Developing a functional school website.
          </h2>

          <div className="project-features">

            <div className="feature-item">
              <span>01</span>

              <div>
                <h3>Website Development</h3>

                <p>
                  Developed the school website using Laravel
                  with a structured and maintainable architecture.
                </p>
              </div>
            </div>


            <div className="feature-item">
              <span>02</span>

              <div>
                <h3>Responsive Interface</h3>

                <p>
                  Built responsive layouts using Bootstrap so
                  the website can be accessed comfortably on
                  different screen sizes.
                </p>
              </div>
            </div>


            <div className="feature-item">
              <span>03</span>

              <div>
                <h3>Content Management</h3>

                <p>
                  Implemented dynamic content management for
                  school information, news, announcements,
                  and other website content.
                </p>
              </div>
            </div>


            <div className="feature-item">
              <span>04</span>

              <div>
                <h3>Database Integration</h3>

                <p>
                  Integrated MySQL database to store and manage
                  dynamic school website data.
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

          <div>Laravel</div>
          <div>PHP</div>
          <div>Bootstrap 5</div>
          <div>MySQL</div>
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
          href="/#projects"
          className="live-project-button"
        >
          Back to Projects ↗
        </a>

      </section>

    </main>
  )
}

export default SMAMWuluhan