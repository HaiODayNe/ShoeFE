import { useState, useRef, useEffect, useContext } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../CartContext";
import { PopupContext } from "./PopupContext";
import PopupContainer from "./PopupContainer";
const FlashSale = () => {
  const { addToCart, isOpen } = useContext(CartContext);
  const { openPopupID } = useContext(PopupContext);
  const [ShoesData, setShoeData] = useState([]);
  const [favorite, setFavorite] = useState({});
  const toggleFavorite = (id) => {
    setFavorite((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
  const navigate = useNavigate();
  const moreInfo = (id) => {
    navigate(`/productdetail/${id}`);
  };
  useEffect(() => {
    axios
      .get("https://684e8519f0c9c9848d285a09.mockapi.io/Shoe")
      .then((response) => {
        setShoeData(response.data);
      })
      .catch((error) => {
        console.error("lỗi", error);
      });
  }, []);
  const img = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 20, 30,
  ];

  const DataFinal = ShoesData.map((item, index) => ({
    ...item,
    Img: img[index % img.length],
  }));
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 4;
  const totalPage = Math.ceil(DataFinal.length / itemPerPage);
  const indexItem = (currentPage - 1) * itemPerPage;
  const pageItem = DataFinal.slice(indexItem, indexItem + itemPerPage);
  const button = [];

  for (let i = 0; i < totalPage; i++) {
    button.push(
      <li
        key={i}
        className="page-item page-link"
        onClick={() => setCurrentPage(i + 1)}
        style={{
          borderBottom: currentPage === i + 1 ? "1px solid black" : "none",
        }}
      >
        {i + 1}
      </li>
    );
  }

  return (
    <section>
      {isOpen && <PopupContainer />}
      <div className="container mb-5 mt-5 ">
        <div className=" text-center mb-2 main_title">FLASH SALE</div>
        <div className="row gy-5">
          {pageItem.map((Item) => (
            <div className="col-12 col-lg-3 col-md-6">
              <div className="card">
                <div className="addToFavorite">
                  <div onClick={() => toggleFavorite(Item.id)}>
                    {favorite[Item.id] ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-heart-fill bi-heart"
                        viewBox="0 0 16 16"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-heart"
                        viewBox="0 0 16 16"
                      >
                        <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
                      </svg>
                    )}
                  </div>
                </div>

                <div onClick={() => moreInfo(Item.id)}>
                  <img
                    src={`/img/product/${Item.Img}.jpg`}
                    class="card-img-top"
                    alt="..."
                  />
                </div>

                <div className="card-body">
                  <h5 className="card-title text-center">{Item.Name}</h5>
                  <p className="card-text text-center">{Item.Version}</p>
                  <h2 className=" card-price text-center">${Item.Price}</h2>
                  <h5 className="card-title text-center">
                    <del> ${Item.Price + 10} </del>
                  </h5>

                  <div className="d-flex justify-content-center gap-3 mt-3">
                    <button
                      href=""
                      class="btn btn-product"
                      onClick={() => {
                        addToCart(Item);
                        openPopupID("addToCart");
                      }}
                    >
                      THÊM VÀO GIỎ
                    </button>
                    <button
                      to="/productdetail"
                      class="btn btn-product"
                      onClick={() => moreInfo(Item.id)}
                    >
                      XEM NHANH
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <nav
          aria-label="Page navigation example "
          className="mt-3 mb-3 d-flex justify-content-center"
        >
          <ul className="pagination ">
            <li
              className="page-item page-link"
              onClick={() => {
                if (currentPage > 0) setCurrentPage(currentPage - 1);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: 30, height: 30 }}
                fill="currentColor"
                class="bi bi-arrow-left-circle"
                viewBox="0 0 16 16"
              >
                <path
                  fill-rule="evenodd"
                  d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z"
                />
              </svg>
            </li>
            {button}
            <li
              className="page-item page-link"
              onClick={() => {
                if (currentPage < totalPage) setCurrentPage(currentPage + 1);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: 30, height: 30 }}
                fill="currentColor"
                class="bi bi-arrow-right-circle"
                viewBox="0 0 16 16"
              >
                <path
                  fill-rule="evenodd"
                  d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"
                />
              </svg>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default FlashSale;
