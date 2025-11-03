import { Component, useState, useEffect, useRef, useContext } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Slider from "./SliderBanner";
import Register from "./Register";
import FlashSale from "./FlashSale";
import axios from "axios";
import { useParams } from "react-router-dom";
import { CartContext } from "../CartContext";
import { Link } from "react-router-dom";
import PopupContainer from "./PopupContainer";
import { PopupContext } from "./PopupContext";
const ProductDetail = () => {
  useEffect(() => {
    document.title = "Sản phẩm";
  }, []);
  const { addToCart, isOpen, setIsOpen } = useContext(CartContext);
  const { openPopupID } = useContext(PopupContext);
  const { productCode } = useParams();
  const [bigImage, setBigImage] = useState("/img/product/1.jpg");
  const [productInfo, setProductInfo] = useState({
    name: "",
    version: "",
    brand: "",
    color: "",
    price: "",
    size: "",
    gender: "",
    quantity: "",
    image: "",
    catalogue: "",
    type: "",
    id: "",
  });

  const [currentColor, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const handlerAddQuantity = () => {
    setQuantity(quantity + 1);
  };
  const handlerSubQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    } else {
      setQuantity(quantity);
    }
  };
  const productColors = [
    { code: "#aa0000", label: "Màu đỏ" },
    { code: "#0016ab", label: "Màu xanh dương" },
    { code: "#b95c00", label: "Màu nâu" },
    { code: "#007e25", label: "Màu xanh lá" },
    { code: "#fdb800", label: "Màu vàng" },
    { code: "#006083", label: "Màu xanh dương đậm" },
  ];

  useEffect(() => {
    axios
      .get(`http://localhost:8080/products/get?productCode=${productCode}`)
      .then((res) => setProductInfo(res.data[0]))
      .catch((err) => console.log(err));
  }, [productCode]);
  console.log(productInfo);
  const smallImages = [
    "/img/product/1.jpg",
    "/img/product/2.jpg",
    "/img/product/3.jpg",
    "/img/product/4.jpg",
    "/img/product/5.jpg",
  ];

  const handlerIMG = (bImage) => {
    setBigImage(bImage);
  };
  return (
    <div>
      {isOpen && <PopupContainer />}
      <Header />
      <Slider />
      <>
        <section>
          <div className="container mb-5  p-0">
            <div className="row gy-5 mt-5">
              <div className="col-md-6 imageSlide ">
                <div className=" mb-3 d-flex gap-3  justify-content-center align-items-center">
                  <img className="big_images" src={bigImage} alt="" />
                </div>
                <div className=" row mt-3 mb-5 d-flex gap-3 justify-content-center align-items-center">
                  {smallImages.map((Image, index) => (
                    <img
                      className="small_images"
                      src={Image}
                      alt=""
                      key={index}
                      onClick={() => handlerIMG(Image)}
                      style={{
                        border: bigImage === Image ? "1px solid red" : "none",
                        boxShadow:
                          bigImage === Image
                            ? "0 0 10px rgba(0,0,0,0.3)"
                            : "none",
                        opacity: bigImage === Image ? "100%" : "70%",
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="col-md-6 ">
                <div className="frame">
                  <h1 className="ProductName">{productInfo.name}</h1>
                  <p className="ProductCode">{productInfo.version}</p>
                  <div className="productIntro">
                    <div className="intro-item">
                      <p>Tên sản phẩm:</p>
                      <h2>{productInfo.name}</h2>
                    </div>
                    <div className="intro-item">
                      <p>Thương hiệu:</p>
                      <h2>{productInfo.brand}</h2>
                    </div>
                    <div className="intro-item">
                      <p>Version:</p>
                      <h2>{productInfo.version}</h2>
                    </div>
                  </div>
                  <div className="price mt-4">
                    <h2 className="currentPrice">${Math.ceil(productInfo.price)}</h2>
                    <del className="originalPrice">
                      ${Math.ceil(productInfo.price) * 1.2}
                    </del>
                  </div>
                  <div className="colorSelection mt-4">
                    <h2>MÀU SẮC:</h2>
                    <div className="colorOptions">
                      {productColors.map((color) => (
                        <button
                          className="colorOption"
                          key={color.code}
                          onClick={() => setColor(color.code)}
                          style={{
                            backgroundColor: color.code,
                            border:
                              currentColor === color.code
                                ? "solid 1px black"
                                : "none",
                          }}
                          aria-label={color.label}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="sizeSelection mt-4 mb-4">
                    <h2>SIZE:</h2>
                    <div className="sizeOptions">
                      <button className="sizeOption">{productInfo.size}</button>
                      <button className="sizeOption">{productInfo.size}</button>
                      <button className="sizeOption">{productInfo.size}</button>
                      <button className="sizeOption">{productInfo.size}</button>
                      <button className="sizeOption">{productInfo.size}</button>
                      <button className="sizeOption">{productInfo.size}</button>
                      <button className="sizeOption">{productInfo.size}</button>
                      <button className="sizeOption">{productInfo.size}</button>
                    </div>
                  </div>
                  <div className="quantitySelection mt-4 mb-4">
                    <h2>SỐ LƯỢNG:</h2>
                    <div className="quantityControl">
                      <button
                        className="quantityButton decrease"
                        aria-label="Giảm số lượng"
                        onClick={handlerSubQuantity}
                      >
                        -
                      </button>
                      <input
                        type=""
                        className="quantityInput text-center"
                        Value={quantity}
                        min={1}
                        aria-label="Số lượng"
                      />
                      <button
                        className="quantityButton increase"
                        aria-label="Tăng số lượng"
                        onClick={handlerAddQuantity}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="actionButtons mt-4 d-flex gap-3">
                    <button
                      className="btn addToCart"
                      type="button"
                      onClick={() => {
                        addToCart(productInfo, quantity);
                        openPopupID("addToCart");
                      }}
                    >
                      THÊM VÀO GIỎ HÀNG
                    </button>
                    <Link to="/cart">
                      <button
                        className="btn buyNow"
                        type="button"
                        onClick={() => {
                          addToCart(productInfo);
                          setIsOpen(false);
                        }}
                      >
                        MUA NGAY
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="container mb-5 mt-5 ">
            <div className="row gy-3 ">
              <div className="col-md-6 d-flex gap-5">
                <div className="info-row px-3">
                  <h2 className="info-item ">Tên sản phẩm</h2>
                  <h1>{productInfo.name}</h1>
                  <h2 className="info-item">Thương hiệu</h2>
                  <h1>{productInfo.brand}</h1>
                  <h2 className="info-item ">Version</h2>
                  <h1>{productInfo.version}</h1>
                </div>
                <div className="info-row px-3">
                  <h2 className="info-item ">Màu sắc</h2>
                  <h1>{productInfo.color}</h1>
                  <h2 className="info-item ">Giới tính</h2>
                  <h1>{productInfo.gender}</h1>
                  <h2 className="info-item ">Giá</h2>
                  <h1>${Math.ceil(productInfo.price)}</h1>
                </div>
                <div className="info-row px-3">
                  <h2 className="info-item ">ID</h2>
                  <h1>{productInfo.id}</h1>
                  <h2 className="info-item ">Catalogue</h2>
                  <h1>{productInfo.category}</h1>
                  <h2 className="info-item ">Size</h2>
                  <h1>{productInfo.size}</h1>
                </div>
              </div>
              <div className="col-md-6 info">
                <h1>GIÀY SNEAKER UNISEX FILA RAY BUMPER</h1>
                <p>
                  Hãy chinh phục mọi ánh nhìn với đôi Giày Sneaker Unisex Fila
                  Ray Bumper, sự kết hợp hoàn hảo giữa thiết kế thời thượng và
                  sự thoải mái tối ưu. Được sản xuất từ những chất liệu cao cấp,
                  Fila Ray Bumper không chỉ mang đến vẻ ngoài bắt mắt mà còn đảm
                  bảo sự bền bỉ và êm ái trong từng bước chân. Nâng tầm phong
                  cách đường phố của bạn ngay hôm nay với đôi Giày Sneaker
                  Unisex Fila Ray Bumper.
                </p>
                <h1>THÔNG SỐ</h1>
                <ul>
                  <li>
                    Được làm từ những chất liệu chất lượng, đảm bảo sự bền bỉ và
                    độ bền cao
                  </li>
                  <li>
                    Kiểu dáng giày đế thấp, ôm chân, mang đến sự thoải mái và
                    năng động
                  </li>
                  <li>
                    Lớp lót mềm mại, êm ái nâng niu đôi bàn chân bạn trong suốt
                    cả ngày dài
                  </li>
                  <li>Dễ dàng kết hợp với nhiều phong cách khác nhau</li>
                  <li>Mã sản phẩm: 1RM02696F-113</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </>
      <FlashSale />
      <Register />
      <Footer />
    </div>
  );
};
export default ProductDetail;
