import WishlistPopup from "../components/Wishlist/WishlistPopup";
import CartPopup from "../components/Cart/CartPopup";
import { usePopups } from "../components/Layout/usePopups";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";
import FeaturedPosts from "../components/FeaturedPosts";
import Testimonials from "../components/Testimonials";
import HomeCta from "../components/HomeCta";
import HomeService from "../components/HomeService";
import Snackbar from "../components/Snackbar/Snackbar";

export const Home = () => {
  const {
    isCartOpen,
    isWishlistOpen,
    closeCart,
    closeWishlist,
    openCart,
    openWishlist,
  } = usePopups();

  return (
    <>
      <Header onCartClick={openCart} onWishlistClick={openWishlist} />
      <HeroSection />
      <HomeService />
      <FeaturedPosts />
      <Testimonials />
      <HomeCta />
      <Footer />
      {isCartOpen && <CartPopup onClose={closeCart} />}
      {isWishlistOpen && <WishlistPopup onClose={closeWishlist} />}
      <Snackbar />
    </>
  );
};

export default Home;
