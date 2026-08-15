import WishlistPopup from "../components/Wishlist/WishlistPopup";
import CartPopup from "../components/Cart/CartPopup";
import { usePopups } from "../components/Layout/usePopups";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import ProductList from "../components/Product/ProductList";
import HomeService from "../components/HomeService";
import FeaturedPosts from "../components/FeaturedPosts";
import Testimonials from "../components/Testimonials";
import HomeCta from "../components/HomeCta";
import Footer from "../components/Footer";
import Snackbar from "../components/Snackbar/Snackbar";
import ErrorBoundary from "../components/ErrorHandler/ErrorBoundary";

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
    <ErrorBoundary>
      <Header onCartClick={openCart} onWishlistClick={openWishlist} />
      <HeroSection />
      <ProductList title="Bestseller Products" />
      <HomeService />
      <FeaturedPosts />
      <Testimonials />
      <HomeCta />
      <Footer />
      {isCartOpen && <CartPopup onClose={closeCart} />}
      {isWishlistOpen && <WishlistPopup onClose={closeWishlist} />}
      <Snackbar />
    </ErrorBoundary>
  );
};

export default Home;
