import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import phoneIcon from "../assets/icons/header-phone-icon.svg";
import mailIcon from "../assets/icons/header-mail-icon.svg";
import instagramIcon from "../assets/icons/instagram-icon.svg";
import youtubeIcon from "../assets/icons/youtube-icon.svg";
import facebookIcon from "../assets/icons/facebook-icon.svg";
import twitterIcon from "../assets/icons/twitter-icon.svg";
import dropdownIcon from "../assets/icons/dropdown-icon.svg";
import profileIcon from "../assets/icons/nav-profile-icon.svg";
import searchIcon from "../assets/icons/nav-search-icon.svg";
import cartIcon from "../assets/icons/cart-icon.svg";
import heartIcon from "../assets/icons/heart-icon.svg";
import hamburgerIcon from "../assets/icons/hamburger-icon.svg";
import closeIcon from "../assets/icons/close-icon.svg";
import "../styles/components/Header.css";

interface HeaderProps {
  onCartClick: () => void;
  onWishlistClick: () => void;
}

const NAV_LINKS = [
  { label: "Home", hasDropdown: false },
  { label: "Shop", hasDropdown: true },
  { label: "About", hasDropdown: false },
  { label: "Blog", hasDropdown: false },
  { label: "Contact", hasDropdown: false },
  { label: "Pages", hasDropdown: false },
];

// Mobile menu shows a different, shorter set of links per the mobile design.
const MOBILE_NAV_LINKS = ["Home", "Product", "Pricing", "Contact"];

const SOCIAL_ICONS = [
  { src: instagramIcon, alt: "Instagram" },
  { src: youtubeIcon, alt: "YouTube" },
  { src: facebookIcon, alt: "Facebook" },
  { src: twitterIcon, alt: "Twitter" },
];

function Header({ onCartClick, onWishlistClick }: HeaderProps) {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const wishlistCount = useAppSelector((state) => state.wishlist.items.length);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="header">
      <div
        className={`header__topbar ${isScrolled ? "header__topbar--hidden" : ""}`}
      >
        <div className="container header__topbar-inner">
          <div className="header__topbar-left">
            <span className="header__topbar-item">
              <img src={phoneIcon} alt="" className="header__topbar-icon" />
              (225) 555-0118
            </span>
            <span className="header__topbar-item">
              <img src={mailIcon} alt="" className="header__topbar-icon" />
              michelle.rivera@example.com
            </span>
          </div>

          <span className="header__topbar-message">
            Follow Us and get a chance to win 80% off
          </span>

          <div className="header__topbar-right">
            <span>Follow Us :</span>
            <div className="header__socials">
              {SOCIAL_ICONS.map((icon) => (
                <img key={icon.alt} src={icon.src} alt={icon.alt} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container header__main">
        <Link to="/" className="header__logo">
          Bandage
        </Link>

        <nav className="header__nav">
          {NAV_LINKS.map((link) => (
            <span key={link.label} className="header__nav-link">
              {link.label}
              {link.hasDropdown && (
                <img src={dropdownIcon} alt="" className="header__nav-caret" />
              )}
            </span>
          ))}
        </nav>

        <div className="header__actions">
          <span className="header__nav-login">
            <img src={profileIcon} alt="" className="header__login-icon" />
            Login / Register
          </span>

          <button className="header__icon-btn" aria-label="Search">
            <img src={searchIcon} alt="" />
          </button>

          <button
            className="header__icon-btn"
            aria-label="Open cart"
            onClick={onCartClick}
          >
            <img src={cartIcon} alt="" />
            {cartCount > 0 && (
              <span className="header__count">{cartCount}</span>
            )}
          </button>

          <button
            className="header__icon-btn header__icon-btn--wishlist"
            aria-label="Open wishlist"
            onClick={onWishlistClick}
          >
            <img src={heartIcon} alt="" />
            {wishlistCount > 0 && (
              <span className="header__count">{wishlistCount}</span>
            )}
          </button>

          <button
            className="header__menu-toggle"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <img src={isMenuOpen ? closeIcon : hamburgerIcon} alt="" />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="header__mobile-nav">
          {MOBILE_NAV_LINKS.map((label, i) => (
            <span
              key={label}
              className={`header__mobile-nav-link ${i === 1 ? "header__mobile-nav-link--muted" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </span>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;
