import { useEffect } from "react";
import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Register from "./Register";
import ProductList from "./productList";
const Product = () => {
  useEffect(() => {
    document.title = "Sản phẩm";
  }, []);
  const [quantityElement, setQuantityElement] = useState(0);

  const countQuantity1 = () => {
    console.log(quantityElement);
    setQuantityElement(quantityElement + 1);
  };

  return (
    <div>
      <Header quantityElement={quantityElement} />
      <div>
        <div
          id="carouselExampleAutoplaying"
          class="carousel slide container mb-5 p-0"
          data-bs-ride="carousel"
        >
          <div class="carousel-inner">
            <div class="carousel-item active " data-bs-interval="3000">
              <div class="col-6 d-grid gap-3 d-flex">
                <img
                  src="/img/banner/banner1.png"
                  class="d-block w-100  "
                  alt="..."
                />
                <img
                  src="/img/banner/banner2.png"
                  class="d-block w-100 "
                  alt="..."
                />
              </div>
            </div>
            <div class="carousel-item " data-bs-interval="3000">
              <div class="col-6 d-grid gap-3 d-flex">
                <img
                  src="/img/banner/banner3.png"
                  class="d-block w-100"
                  alt="..."
                />
                <img
                  src="/img/banner/banner4.png"
                  class="d-block w-100"
                  alt="..."
                />
              </div>
            </div>
            <div class="carousel-item  " data-bs-interval="3000">
              <div class="col-6 d-grid gap-3 d-flex">
                <img
                  src="/img/banner/banner5.png"
                  class="d-block w-100"
                  alt="..."
                />
                <img
                  src="/img/banner/banner6.png"
                  class="d-block w-100"
                  alt="..."
                />
              </div>
            </div>
            <div class="carousel-item " data-bs-interval="3000">
              <div class="col-6 d-grid gap-3 d-flex">
                <img
                  src="/img/banner/banner7.png"
                  class="d-block w-100"
                  alt="..."
                />
                <img
                  src="/img/banner/banner8.png"
                  class="d-block w-100"
                  alt="..."
                />
              </div>
            </div>
            <button
              class="carousel-control-prev "
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="prev"
            >
              <span
                class="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span class="visually-hidden">Previous</span>
            </button>
            <button
              class="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="next"
            >
              <span
                class="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span class="visually-hidden">Next</span>
            </button>
          </div>
        </div>
        <section>
          <div class="container text-center mb-5 mt-5">
            <div class="row service justify-content-center gap-5">
              <div class="col-md-6 d-flex flex-column justify-content-center align-items-center">
                MIỄN PHÍ <br />
                GIAO HÀNG
              </div>
              <div class="col-md-6 d-flex flex-column justify-content-center align-items-center">
                {" "}
                BẢO HÀNH
                <br />1 ĐỔI 1
              </div>
              <div class="col-md-6 d-flex flex-column justify-content-center align-items-center">
                {" "}
                PHỤC VỤ
                <br />
                24/7
              </div>
              <div class="col-md-6 d-flex flex-column justify-content-center align-items-center">
                {" "}
                TRẢ GÓP
                <br />
                LINH HOẠT
              </div>
            </div>
          </div>
        </section>
        <section>
          <div class="container mb-5 mt-5">
            <ProductList countQuantity={countQuantity1} />
          </div>
        </section>
      </div>
      <Register />
      <Footer />
    </div>
  );
};
export default Product;
