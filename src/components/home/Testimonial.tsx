import '../../styles/_furni.scss'
import person_1 from '../../images/person-1.jpg'
import person_2 from '../../images/person_2.jpg'
import person_3 from '../../images/person_3.jpg'





export const Testimonial = () => {
  return (
    <section className="testimonial-section" id="testimonial">
          <div className="testimonial-header">
            <h2>Testimonials</h2>
            <p>
              “Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
              quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam
              vulputate velit imperdiet dolor tempor tristique. Pellentesque
              habitant morbi tristique senectus et netus et malesuada fames ac
              turpis egestas. Integer convallis volutpat dui quis scelerisque.”
            </p>
          </div>

          <div className="container">
            <input type="radio" name="nav" id="first" defaultChecked />
            <input type="radio" name="nav" id="second" />
            <input type="radio" name="nav" id="third" />
            

            <label htmlFor="first" className="first"></label>
            <label htmlFor="second" className="second"></label>
            <label htmlFor="third" className="third"></label>

            <div className="one slide">
              <blockquote>
                <p>
                  <span className="q">&ldquo;</span>
                  He promptly completed the task at hand and communicates really
                  well till the project reaches the finishing line. I recommend
                  him to anyone who wants their work done professionally.
                  <span className="q">&bdquo;</span>
                </p>
              </blockquote>
              <img src={person_1} width="170" height="130" alt='testimonial-img1' />
              <h2>John Doe</h2>
              <h6>Developer Relations at Woof Studios</h6>
            </div>

            <div className="two slide">
              <blockquote>
                <p>
                  <span className="leftq">&ldquo;</span> He promptly completed
                  the task at hand and communicates really well till the project
                  reaches the finishing line. I recommend him to anyone who
                  wants their work done professionally.
                  <span className="rightq">&bdquo;</span>
                </p>
              </blockquote>
              <img src={person_2} width="170" height="130" alt='testimonial-img2' />
              <h2>John Doe</h2>
              <h6>Developer Relations at Woof Studios</h6>
            </div>

            <div className="three slide">
              <blockquote>
                <p>
                  <span className="leftq">&ldquo;</span> He promptly completed
                  the task at hand and communicates really well till the project
                  reaches the finishing line. I recommend him to anyone who
                  wants their work done professionally.
                  <span className="rightq">&bdquo;</span>
                </p>
              </blockquote>
              <img src={person_3}width="170" height="130" alt='testimonial-img3' />
              <h2>John Doe</h2>
              <h6>Developer Relations at Woof Studios</h6>
            </div>
          </div>
        </section>
  )
}
