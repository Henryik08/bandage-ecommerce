import openBookIcon from "../assets/icons/open-book-icon.svg";
import bookReaderIcon from "../assets/icons/book-reader-icon.svg";
import arrowGrowthIcon from "../assets/icons/arrow-growth.svg";
import "../styles/components/HomeService.css"

const SERVICES = [
  { icon: openBookIcon, title: "Easy Wins", desc: "Get your best looking smile now!" },
  {
    icon: bookReaderIcon,
    title: "Concrete",
    desc: "Defalcate is most focused in helping you discover your most beautiful smile",
  },
  { icon: arrowGrowthIcon, title: "Hack Growth", desc: "Overcame any hurdle or any other problem." },
];

const HomeService = () => {
  return (
     <section className="home__services">
        <p className="home__eyebrow">Featured Products</p>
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
  );
}

export default HomeService;