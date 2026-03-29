import '../styles/_furni.scss'
import product_1 from '../images/product-1.png';
import product_2 from '../images/product-2.png';
import product_3 from '../images/product-3.png';

const Services = () => {
  return (
    <div>
       
        <section className="feature-container" id="features">
          <div className="feature-title">
            <h1>Crafted with excellent material.</h1>
            <p>
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </p>
            <button>Explore</button>
          </div>

          <div className="feature-product">
            <div className="feature-image">
              <img src={product_1} alt="" />
              <p>
                Nordic Chair <span>$50.00</span>
              </p>
              <button className="rounded">
                <a href="">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="37px"
                    viewBox="0 -960 960 960"
                    width="30px"
                    fill="#fff"
                  >
                    <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                  </svg>
                </a>
              </button>
            </div>

            <div className="feature-image">
              <img src={product_2} alt="" />
              <p>
                Kruzo Aero Chair <span>$75.00</span>
              </p>
              <button className="rounded">
                <a href="">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="37px"
                    viewBox="0 -960 960 960"
                    width="30px"
                    fill="#fff"
                  >
                    <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                  </svg>
                </a>
              </button>
            </div>

            <div className="feature-image">
              <img src={product_3} alt="" />
              <p>
                Ergonomic Chair <span>$43.00</span>
              </p>
              <button className="rounded">
                <a href="">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="37px"
                    viewBox="0 -960 960 960"
                    width="30px"
                    fill="#fff"
                  >
                    <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                  </svg>
                </a>
              </button>
            </div>
          </div>
        </section>
        
    </div>
  )
}

export default Services