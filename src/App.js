import "./App.css";
import react, { Component } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./component/PageHome";
import Product from "./component/PageProduct";
import ProductDetail from "./component/PageProductDetail";
import Cart from "./component/Cart";
import Login from "./component/PageLogin";
import SignUp from "./component/PageSignUp";
import About from "./component/PageAbout";
import Contact from "./component/PageContact";
import PageBestSelling from "./component/PageBestSelling";
import PageFeaturedProduct from "./component/PageFeaturedProduct";
import PageBlog from "./component/PageBlog";
import PageCollection from "./component/PageCollection";
import PageCheckout from "./component/PageCheckout";
import PageReviewOrder from "./component/PageReview";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./modify.css";
class App extends Component {
  render() {
    return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/productdetail" element={<ProductDetail />} />
        <Route path="/productdetail/:productCode" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<SignUp />} />
        <Route path="/bestselling" element={<PageBestSelling />} />
        <Route path="/featuredproduct" element={<PageFeaturedProduct />} />
        <Route path="/blog" element={<PageBlog />} />
        <Route path="/collection" element={<PageCollection />} />
        <Route path="/checkout" element={<PageCheckout />} />
        <Route path="/review" element={<PageReviewOrder />} />
      </Routes>
    );
  }
}
export default App;
