import Header from "./Header";
import Footer from "./Footer";
import Slide from "./slide";
import { CartContext } from "../CartContext";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PopupContext } from "./PopupContext";
import PopupContainer from "./PopupContainer";

const Cart = () => {
  const navigate = useNavigate();
  const { openPopupID } = useContext(PopupContext);
  const {
    cartItems,
    decreaseQuantity,
    increaseQuantity,
    removeOrder,
    totalPrice,
    handlerCoupon,
    discount,
    checkCoupon,
    isOpen,
    SubmitOrder,
    couponMessage,
  } = useContext(CartContext);
  useEffect(() => {
    document.title = "Giỏ hàng";
  }, []);

  const colors = [
    "#0016ab",
    "#b95c00",
    "#007e25",
    "#fdb800",
    "#006083",
    "#aa0000",
  ];
  const [orderColor, setOrderColor] = useState("#aa0000");

  const handlerChooseColor = (itemID, color) => {
    setOrderColor((prev) => ({
      ...prev,
      [itemID]: color,
    }));
  };
  // lấy id của sp và màu sắc của element
  // đưa vào thành obj {id:color}-- vd{1:#aa0000}
  //set orderColor thành obj và gọi lại ở thanh màu chính

  return (
    <div>
      <Header />
      <Slide />
      {isOpen && <PopupContainer />}
      <section>
        <div className="container">
          <div className="row g-5 p-2">
            <div className="col-xl-8 order p-4">
              <div className="row">
                <div className="col-9 orderTitle">
                  <h1>Sản phẩm</h1>
                </div>
                <div className="col-3">
                  <h1>Tổng tiền</h1>
                </div>
              </div>
              <hr />
              {cartItems.map((item) => (
                <div className="row d-flex ">
                  <div className="col-12 col-xl-3 mb-2 mt-2">
                    <img
                      className="imageOrder"
                      src={`/img/product/${item.Img}.jpg`}
                      alt=""
                    />
                  </div>

                  <div className="yourOrder mb-2 mt-2 col-md-6 col-xl-6 px-4">
                    <h1 className="ProductNameOder">{item.name}</h1>
                    <p className="ProductCodeOder">{item.version}</p>
                    <div className="d-flex align-items-center mt-3 mb-3 colorOrder gap-3">
                      <h4>
                        Màu sắc: <span>Đỏ</span>
                      </h4>
                      <div className="dropdown">
                        <button
                          className="btn dropdown-toggle CurrentOrderColor d-flex justify-content-center align-items-center"
                          style={{
                            backgroundColor: orderColor[item.id] || orderColor,
                          }}
                          type="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        ></button>
                        <ul
                          className="dropdown-menu "
                          data-bs-auto-close="true"
                        >
                          {colors.map((color, index) => (
                            <li key={index}>
                              <button
                                className="dropdown-item colorChange px-3"
                                onClick={() =>
                                  handlerChooseColor(item.id, color)
                                }
                                style={{ backgroundColor: color }}
                              ></button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="d-flex align-items-center mt-3 mb-3 colorOrder gap-3">
                      <h4>Size: </h4>
                      <div className="dropdown">
                        <button
                          className="btn dropdown-toggle CurrentOrderSize d-flex justify-content-center align-items-center"
                          type="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          {item.size}
                        </button>
                        <ul className="dropdown-menu ">
                          <li>
                            <a className="dropdown-item px-3 " href="#">
                              36
                            </a>
                          </li>
                          <li>
                            <a className="dropdown-item px-3" href="#">
                              37
                            </a>
                          </li>
                          <li>
                            <a className="dropdown-item px-3 " href="#">
                              38
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item px-3 text-center"
                              href="#"
                            >
                              39
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item px-3 text-center"
                              href="#"
                            >
                              40
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item px-3 text-center"
                              href="#"
                            >
                              41
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item px-3 text-center"
                              href="#"
                            >
                              42
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item px-3 text-center"
                              href="#"
                            >
                              43
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <button className=" favorite me-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-suit-heart-fill me-1"
                        viewBox="0 0 16 16"
                      >
                        <path d="M4 1c2.21 0 4 1.755 4 3.92C8 2.755 9.79 1 12 1s4 1.755 4 3.92c0 3.263-3.234 4.414-7.608 9.608a.513.513 0 0 1-.784 0C3.234 9.334 0 8.183 0 4.92 0 2.755 1.79 1 4 1" />
                      </svg>
                      Yêu thích
                    </button>
                    <button
                      className="remove"
                      onClick={() => removeOrder(item.id)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-trash-fill me-1"
                        viewBox="0 0 16 16"
                      >
                        <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0" />
                      </svg>
                      Xóa
                    </button>
                  </div>

                  <div className="col-md-6 col-xl-3 mb-2 mt-2">
                    <div className="d-flex align-items-center">
                      <div className="input-group">
                        <button
                          className="btn "
                          type="button"
                          id="btn-minus"
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          -
                        </button>
                        <input
                          type="text"
                          className="form-control text-center"
                          value={item.quantity}
                          min="1"
                          id="quantityInput"
                        />
                        <button
                          className="btn "
                          type="button"
                          id="btn-plus"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="price">
                      <h2 className="currentPriceOrder mt-3">
                        ${item.price * item.quantity}
                      </h2>
                      <del className="originalPriceOrder text-center">
                        ${Math.ceil(item.price * item.quantity * 1.2)}
                      </del>
                    </div>
                  </div>
                  <hr className="mt-3" />
                </div>
              ))}
            </div>
            <div className="col-xl-4 col-12">
              <div className="orderSummary p-4">
                <h1>Thông tin đơn hàng</h1>
                <hr />

                <div className="couponBtn mt-3 mb-3">
                  <div className=" d-flex justify-content-between">
                    <input
                      className="coupon "
                      type="text"
                      placeholder="Mã giảm giá"
                      onChange={handlerCoupon}
                      name="name"
                      id="coupon"
                    />
                    <button
                      className="btn couponButton"
                      type="button"
                      onClick={checkCoupon}
                    >
                      Áp dụng
                    </button>
                  </div>
                  <label htmlFor="" className="form-message">
                    {couponMessage}
                  </label>
                </div>

                <div className="d-flex justify-content-between">
                  <h4>Tổng tiền</h4>
                  <h3>${totalPrice}</h3>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <h4>Khuyến mãi</h4>
                  <h3>{discount}%</h3>
                </div>
                <div className="d-flex justify-content-between">
                  <h4>Số tiền giảm</h4>
                  <h3>${Math.ceil(totalPrice * (discount / 100))}</h3>
                </div>
                <div className="d-flex justify-content-between total">
                  <h4>Cần thanh toán</h4>
                  <h3>${Math.ceil(totalPrice * (1 - discount / 100))}</h3>
                </div>

                <div className="d-grid gap-2 col-12 mx-auto mt-2">
                  <button
                    className="btn register_button"
                    type="button"
                    onClick={() => {
                      SubmitOrder(navigate, cartItems);
                      openPopupID("confirmOrder");
                    }}
                  >
                    Xác nhận đơn
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};
export default Cart;
