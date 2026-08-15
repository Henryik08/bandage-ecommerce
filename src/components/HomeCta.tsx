import ctaBackground from "../assets/images/home-cta-bg.png";
import "../styles/components/HomeCta.css"

const HomeCta = () => {
  return (
    <section
        className="home__cta"
        style={{ backgroundImage: `url(${ctaBackground})` }}
      >
        <div className="home__cta-container">
          <div className="home__cta-content">
            <p className="home__cta-eyebrow">Designing Better Experience</p>
            <h2>
              Problems trying to resolve <br />
              the conflict between
            </h2>
            <div className="descPrice">
              <p className="home__cta-desc">
              Problems trying to resolve the conflict between the two major
              realms of Classical physics.
            </p>
            <p className="home__cta-price">$16.48</p>
            </div>
            
            <button className="home__cta-btn">Add Your Call To Action</button>
          </div>
        </div>
      </section>
  )
}

export default HomeCta;