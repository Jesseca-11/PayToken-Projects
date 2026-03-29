import '../styles/_furni.scss'

 const Footer = () => {
  return (
    <footer>
          <div className="footer-container">
            <div className="left-grid">
              <div className="logo">
                <h2>
                  Furni
                  <span>.</span>
                </h2>
              </div>
              <p>
                Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
                quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam
                vulputate velit imperdiet dolor tempor tristique. Pellentesque
                habitant
              </p>
            </div>
            <div className="footer-links-container">
              <div className="footer-links">
                <a href="#about">About us</a>
                <a href="#services">Services</a>
                <a href="#blog">Blog</a>
                <a href="#contact">Contact us</a>
              </div>

              <div className="footer-links">
                <a href="">Support</a>
                <a href="">Knowledge base</a>
                <a href="">Live chat</a>
                <a href="">Offline chat</a>
              </div>

              <div className="footer-links">
                <a href="">Jobs</a>
                <a href="">Our team</a>
                <a href="">Leadership</a>
                <a href="">Privacy Policy</a>
              </div>

              <div className="footer-links">
                <a href="">Nordic Chair</a>
                <a href="">Kruzo Aero</a>
                <a href="">Ergonomic Chair</a>
                <a href="">Revised Table</a>
              </div>
            </div>
          </div>
        </footer>
  )
}

export default Footer
