import './Contact.css'

function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-content">

        <span className="contact-badge">
          ✦ Get in touch
        </span>

        <h2>
          Let’s build something
          <br />
          <span>great together.</span>
        </h2>

        <p className="contact-description">
          Have a project in mind or looking for a Web Developer?
          Feel free to reach out. I’d be happy to discuss your ideas
          and turn them into a functional digital experience.
        </p>


        <div className="contact-actions">

          <a
            href="#projects"
            className="contact-primary"
            >
            See Project
            <span>↗</span>
            </a>

          <a
            href="https://wa.me/6285790228677"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-secondary"
          >
            WhatsApp
            <span>↗</span>
          </a>

        </div>

      </div>


      <div className="contact-bottom">

        <div className="contact-line"></div>

        <div className="contact-info">

          <div>
            <span>Email</span>
            <a href="mailto:rayhanibrahim02@gmail.com">
              rayhanibrahim02@gmail.com
            </a>
          </div>

          <div>
            <span>Location</span>
            <p>East Java, Indonesia</p>
          </div>

          <div>
            <span>Availability</span>
            <p>Available for working</p>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact