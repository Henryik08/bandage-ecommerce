import heroImage1 from "../../assets/images/hero-image1.jpg";
import heroImage2 from "../../assets/images/hero-image2.jpg";
import heroImage3 from "../../assets/images/hero-image3.jpg";
import heroImage4 from "../../assets/images/hero-image4.jpg";
import ProductList from "../../features/products/ProductList";
import FeaturedPosts from "../../features/homeComponents/FeaturedPosts";
import Testimonials from "../../features/homeComponents/Testimonials";
import ctaBackground from "../../assets/images/home-cta-bg.png";
import openBookIcon from "../../assets/icons/open-book-icon.svg";
import bookReaderIcon from "../../assets/icons/book-reader-icon.svg";
import arrowGrowthIcon from "../../assets/icons/arrow-growth.svg";
import "../../styles/pages/Home.css";

const CATEGORY_TILES = [
  { label: "5 Items", title: "FURNITURE", image: heroImage1, size: "large" },
  { label: "5 Items", title: "FURNITURE", image: heroImage2, size: "wide" },
  { label: "5 Items", title: "FURNITURE", image: heroImage3, size: "small" },
  { label: "5 Items", title: "FURNITURE", image: heroImage4, size: "small" },
];

const SERVICES = [
  { icon: openBookIcon, title: "Easy Wins", desc: "Get your best looking smile now!" },
  {
    icon: bookReaderIcon,
    title: "Concrete",
    desc: "Defalcate is most focused in helping you discover your most beautiful smile",
  },
  { icon: arrowGrowthIcon, title: "Hack Growth", desc: "Overcame any hurdle or any other problem." },
];

function Home() {
  return (
    <div className="home">
      <section className="home__hero ">
        <div className="home__hero-grid">
          {CATEGORY_TILES.map((tile, i) => (
            <div
              className={`home__hero-tile home__hero-tile--${tile.size}`}
              key={i}
              style={{ backgroundImage: `url(${tile.image})` }}
            >
              <span className="home__hero-label">{tile.label}</span>
              <h3>{tile.title}</h3>
              <span className="home__hero-link">Read More</span>
            </div>
          ))}
        </div>
      </section>

      <ProductList paginated title="Bestseller Products" />

      <section className="home__services">
        <p className="home__eyebrow">FEATURED PRODUCTS</p>
        <h2>THE BEST SERVICES</h2>
        <p className="home__subtitle">Problems trying to resolve the conflict between</p>

        <div className="home__services-grid">
          {SERVICES.map((s) => (
            <div className="home__service" key={s.title}>
              <img src={s.icon} alt="" className="home__service-icon" />
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

       <FeaturedPosts />

       <Testimonials />

      <section
        className="home__cta"
        style={{ backgroundImage: `url(${ctaBackground})` }}
      >
        <div className="container">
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
    </div>
  );
}

export default Home;
