function Hero() {
  return (
    <main className="hero" id="hero">

      <div className="hero-background"></div>

      <div className="hero-content">

        <div className="hero-badge">
  <span className="badge-dot"></span>

  <span className="typing-badge">
    Welcome to Rayhan Portfolio
  </span>
</div>

        <h1 >
          Turning ideas into
          <br />

          <span >
            digital experiences
          </span>
        </h1>

        <p>
          I’m Rayhan, a Web Developer who builds modern websites
          with clean interfaces, thoughtful interactions, and
          solid functionality.
        </p>

        <div className="hero-buttons">

          <a
            href="https://drive.google.com/file/d/1Ipo6jN4JQAFIBosXdjoBmND1E0fYxMOp/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            Curriculum Vitae (CV)
          </a>

          <a
            href="#projects"
            className="secondary-button"
          >
            See Projects
          </a>

        </div>

      </div>

      <div className="scroll-indicator">

        <span>Scroll down</span>

        <div className="scroll-line"></div>

        <div className="mouse">
          <div></div>
        </div>

        <div className="scroll-line"></div>

        <span>to see projects</span>

      </div>

    </main>
  )
}

export default Hero