import instagramIcon from "../assets/icons/instagram-icon.svg";
import facebookIcon from "../assets/icons/facebook-icon.svg";
import twitterIcon from "../assets/icons/twitter-icon.svg";
import "../styles/components/Footer.css";

const FOOTER_COLUMNS = [
  {
    title: "Company Info",
    links: ["About Us", "Carrier", "We are hiring", "Blog"],
  },
  {
    title: "Legal",
    links: ["About Us", "Carrier", "We are hiring", "Blog"],
  },
  {
    title: "Features",
    links: ["Business Marketing", "User Analytic", "Live Chat", "Unlimited Support"],
  },
  {
    title: "Resources",
    links: ["IOS & Android", "Watch a Demo", "Customers", "API"],
  },
];

const SOCIAL_ICONS = [
  { src: facebookIcon, alt: "Facebook" },
  { src: instagramIcon, alt: "Instagram" },
  { src: twitterIcon, alt: "Twitter" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className=" footer__top">
        <h2 className="footer__brand">Bandage</h2>
        <div className="footer__socials">
          {SOCIAL_ICONS.map((icon) => (
            <img
              key={icon.alt}
              src={icon.src}
              alt={icon.alt}
              className="footer__social-icon"
            />
          ))}
        </div>
      </div>

      <div className="footer__divider " />

      <div className="  footer__columns">
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title} className="footer__column">
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer__column footer__newsletter">
          <h3>Get In Touch</h3>
          <form className="footer__subscribe" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your Email" />
            <button type="submit">Subscribe</button>
          </form>
          <p className="footer__note">Lore imp sum dolor Amit</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>Made With Love By Finland All Right Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;