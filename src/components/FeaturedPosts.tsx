import bedroomImg from "../assets/images/featuredPosts-image1.jpg";
import kitchenImg from "../assets/images/featuredPosts-image2.jpg";
import greenRoomImg from "../assets/images/featuredPosts-image3.jpg";
import alarmClockIcon from "../assets/icons/alarm-clock-icon.svg";
import commentChartIcon from "../assets/icons/comment-chart-icon.svg";
import arrowNextIcon from "../assets/icons/icon-arrow-next.svg";
import "../styles/components/FeaturedPosts.css";

interface Post {
  image: string;
  tags: string[];
  title: string;
  description: string;
  date: string;
  comments: number;
}

const POSTS: Post[] = [
  {
    image: bedroomImg,
    tags: ["Google", "Trending", "New"],
    title: "Loudest à la Madison #1 (L'integral)",
    description:
      "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: "22 April 2021",
    comments: 10,
  },
  {
    image: kitchenImg,
    tags: ["Google", "Trending", "New"],
    title: "Loudest à la Madison #1 (L'integral)",
    description:
      "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: "22 April 2021",
    comments: 10,
  },
  {
    image: greenRoomImg,
    tags: ["Google", "Trending", "New"],
    title: "Loudest à la Madison #1 (L'integral)",
    description:
      "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: "22 April 2021",
    comments: 10,
  },
];

function FeaturedPosts() {
  return (
    <section className="featured-posts">
      <div className="featured-posts__heading">
        <p className="featured-posts__eyebrow">Practice Advice</p>
        <h2>Featured Posts</h2>
      </div>

      <div className="featured-posts__grid">
        {POSTS.map((post, i) => (
          <article className="post-card" key={i}>
            <div className="post-card__image-wrap">
              <img src={post.image} alt={post.title} className="post-card__image" />
              <span className="post-card__badge">NEW</span>
            </div>

            <div className="post-card__body">
              <p className="post-card__tags">
                {post.tags.map((tag, i) => (
                  <span
                    key={tag}
                    className={i === 0 ? "post-card__tag post-card__tag--primary" : "post-card__tag"}
                  >
                    {tag}
                  </span>
                ))}
              </p>
              <h3 className="post-card__title">{post.title}</h3>
              <p className="post-card__desc">{post.description}</p>

              <div className="post-card__meta">
                <span className="post-card__meta-item">
                  <img src={alarmClockIcon} alt="" />
                  {post.date}
                </span>
                <span className="post-card__meta-item">
                  <img src={commentChartIcon} alt="" />
                  {post.comments} comments
                </span>
              </div>

              <a href="#" className="post-card__link">
                Learn More
                <img src={arrowNextIcon} alt="" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeaturedPosts;