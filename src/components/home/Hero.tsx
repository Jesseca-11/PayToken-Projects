import hero_couch from '../../images/couch.png'
import '../../styles/_furni.scss'

const Hero = () => {
  return (
    <section className="hero-section">
          <div className="hero-content">
            <h1>Modern Interior Design Studio</h1>
            <p>
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </p>
            <div className="hero-buttons">
              <button>Shop Now</button>
              <button className="explore-btn">Explore</button>
            </div>
          </div>

          <div className="hero-img">
            <div className="hero-img-box">
              <img
                src={hero_couch}
                width="780px"
                height="560px"
                alt=""
              />
            </div>
          </div>
        </section>
  )
}

export default Hero