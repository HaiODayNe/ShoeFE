import { Component, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const FeaturedProduct = () => {
  const images = [
    { img: "flex1", name: "Adidas" },
    { img: "flex2", name: "Nike" },
    { img: "flex3", name: "Puma" },
    { img: "flex4", name: "Sneaker" },
    { img: "flex5", name: "Converse" },
    { img: "flex6", name: "Vans" },
    { img: "flex7", name: "New Balance" },
    { img: "flex8", name: "Reebok" },
    { img: "flex9", name: "Fila" },
  ];
  const [page, setPage] = useState(images.slice(0, 4));
  const [indexStart, setIndexStart] = useState(0);
  const [indexEnd, setIndexEnd] = useState(4);
  const nextPage = () => {
    if (indexEnd < 9) {
      setIndexStart((prev) => prev + 1);
      setIndexEnd((prev) => prev + 1);
    } else {
      setIndexStart((prev) => prev - 4);
      setIndexEnd((prev) => prev - 4);
    }
  };
  const prevPage = () => {
    if (indexStart > 0) {
      setIndexStart((prev) => prev - 1);
      setIndexEnd((prev) => prev - 1);
    } else {
      setIndexStart((prev) => prev + 4);
      setIndexEnd((prev) => prev + 4);
    }
  };
  useEffect(() => {
    setPage(images.slice(indexStart, indexEnd));
  }, [indexEnd, indexStart]);

  return (
    <section>
      <div className="container mb-5 mt-5 ">
        <div className=" text-center mb-2 main_title">SẢN PHẨM NỔI BẬT</div>
        <div className="row gy-5">
          <div className=" col-lg-4 ">
            <div
              className=" mx-auto wow animate__fadeInUp "
              data-wow-duration="1.6s"
            >
              <img className="trend_poster" src="/img/poster1.jpg" alt="" />
            </div>
          </div>
          <div className=" col-lg-8 ">
            <div className="row gy-5">
              {page.map((p) => (
                <div className=" col-lg-3 col-sm-3 ">
                  <Link to="/featuredproduct">
                    <div
                      className="mx-auto  trend_card wow animate__fadeInUp"
                      data-wow-duration="1.6s"
                    >
                      <img
                        className="background"
                        src={`/img/flex/${p.img}.jpg`}
                        alt=""
                      />
                      <div className="card_content">
                        <div className="profile_image">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            className="bi bi-chevron-double-right"
                            viewBox="0 0 16 16"
                          >
                            <path
                              fillRule="evenodd"
                              d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708"
                            />
                            <path
                              fillRule="evenodd"
                              d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708"
                            />
                          </svg>
                        </div>
                        <h3 className="title">{p.name}</h3>
                      </div>
                      <div className="backdrop"></div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            <nav
              aria-label="Page navigation example "
              className="mt-3 mb-3 d-flex justify-content-center"
            >
              <ul className="pagination ">
                <li className="page-item">
                  <button className="page-link" onClick={prevPage}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="30"
                      height="30"
                      fill="currentColor"
                      className="bi bi-arrow-left-circle"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fillRule="evenodd"
                        d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z"
                      />
                    </svg>
                  </button>
                </li>
                <li className="page-item">
                  <button className="page-link" onClick={nextPage}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="30"
                      height="30"
                      fill="currentColor"
                      className="bi bi-arrow-right-circle"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fillRule="evenodd"
                        d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"
                      />
                    </svg>
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
