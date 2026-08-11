import './Services.css'

import servicesImage from '../assets/services.jpg'

function Services() {
  const services = [
    {
      icon: '⌘',
      title: 'Company Profile',
      description:
        'Professional websites that help businesses present their brand, services, and information clearly to potential customers.',
    },
    {
      icon: '✣',
      title: 'Web Application',
      description:
        'Custom web applications designed to solve specific business needs with practical and reliable functionality.',
    },
    {
      icon: '◇',
      title: 'E-Commerce',
      description:
        'Modern online stores with intuitive product browsing, shopping flows, and integrated payment solutions.',
    },
    {
      icon: '▣',
      title: 'Front-End Development',
      description:
        'Responsive and interactive interfaces built with attention to performance, usability, and visual detail.',
    },
  ]

  return (
    <section className="services-section" id="services">

      <div className="services-top">

        {/* LEFT CONTENT */}
        <div className="services-content">

          <span className="services-badge">
            ✦ Web Development
          </span>

          <h2>Services</h2>

          <p className="services-description">
            Building modern, responsive websites that combine
            clean interfaces, smooth interactions, and reliable
            functionality.
          </p>

          {/* TECHNOLOGY / SERVICE TAGS */}
          <div className="services-tags">
            <span>Responsive Web Design</span>
            <span>Front-End Development</span>
            <span>Web Application</span>
            <span>Company Profile</span>
            <span>E-Commerce</span>
          </div>

          {/* BUTTONS */}
          <div className="services-buttons">
            <a href="#contact" className="services-btn primary">
              Let's Work Together
            </a>

            <a href="#projects" className="services-btn">
              See Projects
            </a>
          </div>

        </div>


        {/* IMAGE */}
        <div className="services-image-wrapper">
          <img
            src={servicesImage}
            alt="Web Development"
            className="services-image"
          />
        </div>

      </div>


      {/* SERVICES CARDS */}
      <div className="services-grid">

        {services.map((service) => (
          <div
            className="service-card"
            key={service.title}
          >

            <div className="service-card-header">

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

            </div>

            <div className="service-divider"></div>

            <p>
              {service.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Services