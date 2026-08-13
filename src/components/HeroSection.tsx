import heroImage1 from "../assets/images/hero-image1.jpg";
import heroImage2 from "../assets/images/hero-image2.jpg";
import heroImage3 from "../assets/images/hero-image3.jpg";
import heroImage4 from "../assets/images/hero-image4.jpg";
import "../styles/components/HeroSection.css";


const CATEGORY_TILES = [
  { label: "5 Items", title: "FURNITURE", image: heroImage1, size: "large" },
  { label: "5 Items", title: "FURNITURE", image: heroImage2, size: "wide" },
  { label: "5 Items", title: "FURNITURE", image: heroImage3, size: "small" },
  { label: "5 Items", title: "FURNITURE", image: heroImage4, size: "small" },
];
const HeroSection = () => {
  return (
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
  );
}

export default HeroSection