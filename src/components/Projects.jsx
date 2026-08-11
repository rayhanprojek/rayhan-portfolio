import './Projects.css'

import sgtImage from '../assets/project-sgt.jpg'
import smamImage from '../assets/project-smam.jpg'
import syntax from '../assets/syntax.png'

function Projects() {
  const projects = [
    {
      id: 'sgtgeomedia',
      title: 'SGTGeomedia',
      category: 'Company Profile, Article and Services',
      image: sgtImage,
    },
    {
      id: 'smam-2-wuluhan',
      title: 'SMAM 2 Wuluhan',
      category: 'School Website',
      image: smamImage,
    },
    {
      id: 'syntaxbrew',
      title: 'Syntaxbrew',
      category: 'Company Profile',
      image: syntax,
    },
  ]

  return (
    <section className="projects-section" id="projects">

      {/* HEADER */}
      <div className="projects-header">

        <div className="projects-title">
          <h2>Recent Works</h2>

          <div className="projects-arrow">
            ↓
          </div>
        </div>

        <div className="projects-header-line"></div>

      </div>

      {/* PROJECT LIST */}
      <div className="projects-grid">

        {projects.map((project) => (
          <article
            className="project-card"
            key={project.id}
          >

            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            <div className="project-overlay"></div>

            <div className="project-info">

              <div>
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>
              </div>

              <a
                href={`/projects/${project.id}`}
                className="project-button"
              >
                View Case Study
                <span>↗</span>
              </a>

            </div>

          </article>
        ))}

      </div>

    </section>
  )
}

export default Projects