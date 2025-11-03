import { Component } from "react";
import { Link } from "react-router-dom";
export default class Collection2025 extends Component {
  render() {
    return (
      <section>
        <div className="container mb-5 mt-5 ">
          <div className=" text-center mb-2 main_title">BỘ SƯU TẬP HÈ 2025</div>
          <div className="row gy-5 mt-3">
            <div
              id="carouselExampleAutoplaying"
              class="carousel slide container mb-5 p-0"
              data-bs-ride="carousel"
            >
              <div class="carousel-inner">
                <Link to="/collection">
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
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
