function Navbar() {
  return (
    <nav className="navbar">
      <a href="#hero" className="navbar-logo">
    <div className="logo-mark">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>

    <span>Rayhan Portfolio</span>
    </a>

      <div className="navbar-menu">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        

        <a href="#contact" className="template-button">
          ✨
          <span>Get in Touch</span>
        </a>
      </div>
    </nav>
  )
}

export default Navbar