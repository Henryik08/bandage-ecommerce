import avatarImage from "../assets/images/avatar-image.png";
import starFilledIcon from "../assets/icons/star-filled-icon.svg";
import starIcon from "../assets/icons/star-icon.svg";
import gridImage1 from "../assets/images/grid-image1.jpg";
import gridImage2 from "../assets/images/grid-image2.jpg";
import gridImage3 from "../assets/images/grid-image3.jpg";
import gridImage4 from "../assets/images/grid-image4.jpg";
import gridImage5 from "../assets/images/grid-image5.jpg";
import gridImage6 from "../assets/images/grid-image6.jpg";
import gridImage7 from "../assets/images/grid-image7.jpg";
import gridImage8 from "../assets/images/grid-image8.jpg";
import gridImage9 from "../assets/images/grid-image9.jpg";
import "../styles/components/Testimonials.css";

const GRID_IMAGES = [
  gridImage1,
  gridImage2,
  gridImage3,
  gridImage4,
  gridImage5,
  gridImage6,
  gridImage7,
  gridImage8,
  gridImage9,
];

const RATING = 4;
const MAX_RATING = 5;

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonials__quote">
        <h2>What they say about us</h2>

        <img src={avatarImage} alt="Regina Miles" className="testimonials__avatar" />

        <div className="testimonials__stars">
          {Array.from({ length: MAX_RATING }).map((_, i) => (
            <img
              key={i}
              src={i < RATING ? starFilledIcon : starIcon}
              alt=""
              className="testimonials__star"
            />
          ))}
        </div>

        <p className="testimonials__text">
          late helps you see how many more days you need to work to reach
          your financial goal.
        </p>

        <p className="testimonials__name">Regina Miles</p>
        <p className="testimonials__role">Designer</p>
      </div>

      <div className="testimonials__grid">
        {GRID_IMAGES.map((src, i) => (
          <img key={i} src={src} alt="" className="testimonials__grid-image" />
        ))}
      </div>
    </section>
  );
}

export default Testimonials;