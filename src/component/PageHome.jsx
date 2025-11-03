import { useEffect } from "react";
import Header from "./Header";
import Slider from "./SliderBanner";
import Footer from "./Footer";
import BestSelling from "./Best_selling";
import FeaturedProduct from "./Featured_products";
import FlashSale from "./FlashSale";
import Collection2025 from "./Collection";
import Register from "./Register";
import Blog from "./Blog";
import PopupExample from "./PopupContext";
const Home = () => {
  useEffect(() => {
    document.title = "Trang chủ";
  }, []);

  return (
    <div>
      <Header />
      <Slider />
      <BestSelling />
      <FeaturedProduct />
      <FlashSale />
      <Collection2025 />
      <Blog />
      <Register />
      <Footer />
    </div>
  );
};
export default Home;
