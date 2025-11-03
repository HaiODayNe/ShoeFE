import Header from "./Header";
import Footer from "./Footer";
import Slide from "./slide";
import { CartContext } from "../CartContext";
import { useContext, useEffect, useState } from "react";
import Validator from "../validator";
import CountdownTimer from "./CountDown";
import { useNavigate } from "react-router-dom";
import PopupContainer from "./PopupContainer";
import { PopupContext } from "./PopupContext";
const PageCheckout = () => {
  const navigate = useNavigate();
  const [payInfo, setPayInfo] = useState({});
  const handleExpire = () => {
    alert("Hết thời gian!");
  };
  const {
    cartItems,
    checkoutTotal,
    totalPrice,
    discount,
    handlerPayoutInfo,
    PayoutInfo,
    CompleteOrder,
    isOpen,

  } = useContext(CartContext);
  const { openPopupID } = useContext(PopupContext);
  const cardElement = (
    <div>
      <div className="">
        <div className="d-grid aligh-item-start mb-4 mt-4">
          <label htmlFor="">Tên trên thẻ</label>
          <input
            type="text"
            name="cardholder"
            id="cardholder"
            onClick={handlerPayoutInfo}
          />
          <span htmlFor="" className="form-message"></span>
        </div>
        <div className="d-grid  mb-4 mt-4">
          <label htmlFor="">Số thẻ</label>
          <input
            type="text"
            name="cardNumber"
            id="cardNumber"
            onClick={handlerPayoutInfo}
          />
          <span htmlFor="" className=" form-message"></span>
        </div>
      </div>

      <div className=" row gap-3 d-flex aligh-item-start ">
        <div className="flex-fill cardinfo d-grid col-3">
          <label htmlFor="">Tháng</label>
          <input
            type="text"
            name="month"
            id="month"
            placeholder="MM"
            onChange={handlerPayoutInfo}
          />
          <span
            htmlFor=""
            className="form-message form-text text-danger"
          ></span>
        </div>
        <div className="flex-fill cardinfo d-grid col-3">
          <label htmlFor="">Năm</label>
          <input
            type="text"
            name="year"
            id="year"
            placeholder="YY"
            onChange={handlerPayoutInfo}
          />
          <span
            htmlFor=""
            className="form-message form-text text-danger"
          ></span>
        </div>
        <div className="flex-fill cardinfo d-grid col-3">
          <label htmlFor="">CVV</label>
          <input
            type="text"
            name="CVV"
            id="CVV"
            placeholder="CVV"
            onChange={handlerPayoutInfo}
          />
          <span
            htmlFor=""
            className="form-message form-text text-danger"
          ></span>
        </div>
      </div>
    </div>
  );
  const walletElement = (
    <div className="row">
      <div className="col-5 Momo">
        <div>
          <img src="./img/momo QR.jpg" alt="" />
        </div>
      </div>
      <div className="col-7 QRApp mt-5 text-center">
        <h3>Dùng ứng dụng MoMo quét mã QR để tiếp tục</h3>
        <h1>THANH TOÁN DỊCH VỤ GOOGLE</h1>
        <div className="row QRAppLogo d-flex justify-content-center mt-4">
          <img src="./img/logoicon.png" alt="" />
          <img src="./img/Logo-MoMo-Circle.png" alt="" />
        </div>

        <div className="row mt-4">
          <div className=" d-flex justify-content-center">
            <svg
              fill="hsl(0, 0%, 31%)"
              width={25}
              height={25}
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx={12} cy={3} r={0}>
                <animate
                  id="spinner_6RAU"
                  begin="0;spinner_GErc.end-0.5s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx="16.50" cy="4.21" r={0}>
                <animate
                  id="spinner_khXL"
                  begin="spinner_6RAU.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx="7.50" cy="4.21" r={0}>
                <animate
                  id="spinner_GErc"
                  begin="spinner_JEaM.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx="19.79" cy="7.50" r={0}>
                <animate
                  id="spinner_9orP"
                  begin="spinner_khXL.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx="4.21" cy="7.50" r={0}>
                <animate
                  id="spinner_JEaM"
                  begin="spinner_RwRf.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx={21.0} cy={12.0} r={0}>
                <animate
                  id="spinner_W8J5"
                  begin="spinner_9orP.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx={3.0} cy={12.0} r={0}>
                <animate
                  id="spinner_RwRf"
                  begin="spinner_tByH.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx="19.79" cy="16.50" r={0}>
                <animate
                  id="spinner_tedm"
                  begin="spinner_W8J5.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx="4.21" cy="16.50" r={0}>
                <animate
                  id="spinner_tByH"
                  begin="spinner_c3Lr.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx="16.50" cy="19.79" r={0}>
                <animate
                  id="spinner_QxRo"
                  begin="spinner_tedm.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx="7.50" cy="19.79" r={0}>
                <animate
                  id="spinner_c3Lr"
                  begin="spinner_PW3C.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
              <circle cx={12} cy={21} r={0}>
                <animate
                  id="spinner_PW3C"
                  begin="spinner_QxRo.begin+0.1s"
                  attributeName="r"
                  calcMode="spline"
                  dur="0.6s"
                  values="0;2;0"
                  keySplines=".27,.42,.37,.99;.53,0,.61,.73"
                />
              </circle>
            </svg>
            <label className=" text-center px-4" htmlFor="">
              Đang chờ bạn quét mã
            </label>
          </div>
          <label className="text-center " htmlFor="">
            Mã hết hạn sau:{" "}
            <CountdownTimer initialMinutes={10} onExpire={handleExpire} />
          </label>
        </div>
      </div>
      <hr />
      <div className="row  mt-4">
        <div className="col-4 QRAppLogo d-flex flex-column align-items-center justify-content-center text-center">
          <img src="./img/Logo-MoMo-Circle.png" alt="" />
          <label className="mt-3" htmlFor="">
            1. Mở và đăng nhập vào ứng dụng Momo
          </label>
        </div>
        <div className="col-4 d-flex flex-column align-items-center justify-content-center text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={70}
            height={70}
            fill="currentColor"
            className="bi bi-qr-code-scan"
            viewBox="0 0 16 16"
          >
            <path d="M0 .5A.5.5 0 0 1 .5 0h3a.5.5 0 0 1 0 1H1v2.5a.5.5 0 0 1-1 0zm12 0a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0V1h-2.5a.5.5 0 0 1-.5-.5M.5 12a.5.5 0 0 1 .5.5V15h2.5a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5m15 0a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1 0-1H15v-2.5a.5.5 0 0 1 .5-.5M4 4h1v1H4z" />
            <path d="M7 2H2v5h5zM3 3h3v3H3zm2 8H4v1h1z" />
            <path d="M7 9H2v5h5zm-4 1h3v3H3zm8-6h1v1h-1z" />
            <path d="M9 2h5v5H9zm1 1v3h3V3zM8 8v2h1v1H8v1h2v-2h1v2h1v-1h2v-1h-3V8zm2 2H9V9h1zm4 2h-1v1h-2v1h3zm-4 2v-1H8v1z" />
            <path d="M12 9h2V8h-2z" />
          </svg>
          <label className="mt-3" htmlFor="">
            2. Chọn vào tính năng quét mã ở góc phải màn hình
          </label>
        </div>
        <div className="col-4 d-flex flex-column align-items-center justify-content-center text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={70}
            height={70}
            fill="currentColor"
            className="bi bi-qr-code"
            viewBox="0 0 16 16"
          >
            <path d="M2 2h2v2H2z" />
            <path d="M6 0v6H0V0zM5 1H1v4h4zM4 12H2v2h2z" />
            <path d="M6 10v6H0v-6zm-5 1v4h4v-4zm11-9h2v2h-2z" />
            <path d="M10 0v6h6V0zm5 1v4h-4V1zM8 1V0h1v2H8v2H7V1zm0 5V4h1v2zM6 8V7h1V6h1v2h1V7h5v1h-4v1H7V8zm0 0v1H2V8H1v1H0V7h3v1zm10 1h-1V7h1zm-1 0h-1v2h2v-1h-1zm-4 0h2v1h-1v1h-1zm2 3v-1h-1v1h-1v1H9v1h3v-2zm0 0h3v1h-2v1h-1zm-4-1v1h1v-2H7v1z" />
            <path d="M7 12h1v3h4v1H7zm9 2v2h-3v-1h2v-1z" />
          </svg>
          <label className="mt-3" htmlFor="">
            3. Đưa Camera và quét mã QR ở trên
          </label>
        </div>
      </div>
    </div>
  );
  const codElement = "";
  const cardIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={25}
      height={25}
      fill="currentColor"
      className="bi bi-credit-card"
      viewBox="0 0 16 16"
    >
      <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v1h14V4a1 1 0 0 0-1-1zm13 4H1v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1z" />
      <path d="M2 10a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
    </svg>
  );
  const walletIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={25}
      height={20}
      fill="currentColor"
      className="bi bi-wallet"
      viewBox="0 0 16 16"
    >
      <path d="M0 3a2 2 0 0 1 2-2h13.5a.5.5 0 0 1 0 1H15v2a1 1 0 0 1 1 1v8.5a1.5 1.5 0 0 1-1.5 1.5h-12A2.5 2.5 0 0 1 0 12.5zm1 1.732V12.5A1.5 1.5 0 0 0 2.5 14h12a.5.5 0 0 0 .5-.5V5H2a2 2 0 0 1-1-.268M1 3a1 1 0 0 0 1 1h12V2H2a1 1 0 0 0-1 1" />
    </svg>
  );
  const codIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={25}
      height={25}
      fill="currentColor"
      className="bi bi-currency-dollar"
      viewBox="0 0 16 16"
    >
      <path d="M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.162v4.031c-1.149-.17-1.94-.8-2.131-1.718zm3.391-3.836c-1.043-.263-1.6-.825-1.6-1.616 0-.944.704-1.641 1.8-1.828v3.495l-.2-.05zm1.591 1.872c1.287.323 1.852.859 1.852 1.769 0 1.097-.826 1.828-2.2 1.939V8.73z" />
    </svg>
  );
  const payMethods = [
    {
      method: "card",
      element: cardElement,
      name: "Thẻ Visa/Master Card",
      icon: cardIcon,
    },
    {
      method: "wallet",
      element: walletElement,
      name: "Ví Momo",
      icon: walletIcon,
    },
    {
      method: "cod",
      element: codElement,
      name: "Thanh toán khi nhận hàng",
      icon: codIcon,
    },
  ];

  const handlerPayMethod = (method) => {
    setPayInfo(method);
  };
  useEffect(() => {
    document.title = "Đặt hàng";
  }, []);
  useEffect(() => {
    Validator({
      form: "#customerInfo",
      errorSelector: ".form-message",
      rules: [
        Validator.isRequired("#customerName"),
        Validator.isRequired("#customerAddress"),
        Validator.isPhoneNumber("#customerPhone"),
        ...(payInfo.method === "card"
          ? [
            Validator.isRequired("#cardholder"),
            Validator.isRequired("#cardNumber"),
            Validator.isRequired("#month"),
            Validator.isRequired("#year"),
            Validator.isRequired("#CVV"),
            Validator.isMonth("#month"),
            Validator.isYear("#year"),
            Validator.isCVV("#CVV"),
            Validator.isCardNumbers("#cardNumber"),
          ]
          : []),
      ],
    });
  }, [payInfo.method]);

  return (
    <>
      <Header />
      <Slide />
      <section>
        {isOpen && <PopupContainer />}
        <div className="container ">
          <div className="row d-flex gap-3 align-items-start justify-content-between">
            <div className="col-lg-7 col-12 ">
              <form action="" id="customerInfo">
                <div className="Customer">
                  <h2>Thông tin người nhận</h2>
                  <div className=" customerInfo">
                    <div className="d-grid mb-4 mt-4">
                      <label htmlFor="">Tên người nhận</label>
                      <input
                        type="text"
                        name="customerName"
                        id="customerName"
                        onChange={handlerPayoutInfo}
                      />
                      <span class="ps-2 form-message"></span>
                    </div>
                    <div className="d-grid  mb-4 mt-4">
                      <label htmlFor="">Số điện thoại</label>
                      <input
                        type="text"
                        name="customerPhone"
                        id="customerPhone"
                        onChange={handlerPayoutInfo}
                      />
                      <span class="ps-2 form-message"></span>
                    </div>
                    <div className="d-grid  mb-3 mt-4">
                      <label htmlFor="">Địa chỉ</label>
                      <input
                        type="text"
                        name="customerAddress"
                        id="customerAddress"
                        onChange={handlerPayoutInfo}
                      />
                      <span class="ps-2 form-message"></span>
                    </div>
                  </div>
                </div>
                <div className="pay mt-5">
                  <h5>Thanh toán</h5>
                  <div className="d-flex justify-content-between gap-3">
                    {payMethods.map((payMethod) => (
                      <button
                        className="flex-fill payMethod text-center"
                        key={payMethod.method}
                        onClick={(e) => {
                          e.preventDefault();
                          handlerPayMethod(payMethod);
                        }}
                        style={{
                          border:
                            payInfo.method === payMethod.method
                              ? "1px solid #730000"
                              : "1px solid #929292",

                          backgroundColor:
                            payInfo.method === payMethod.method
                              ? "#f3f3f3"
                              : "",
                        }}
                      >
                        <div className="mb-3">{payMethod.icon}</div>
                        <h2 htmlFor="">{payMethod.name}</h2>
                      </button>
                    ))}
                  </div>
                  <div>{payInfo.element}</div>
                </div>
              </form>
            </div>
            <div className="col-lg-4 col-12 OrderSummary ">
              <h1>Sản phẩm</h1>
              <hr />
              {cartItems.map((cartItem) => (
                <div className="row d-flex mb-2">
                  <div className="col-4 product">
                    <div>
                      <img src={`/img/product/${cartItem.Img}.jpg`} alt="" />
                    </div>
                  </div>
                  <div className="col-4 productInfo">
                    <h2>{cartItem.Name}</h2>
                    <h3>{cartItem.Version}</h3>
                  </div>
                  <div className="col-4 productInfo d-flex justify-content-end">
                    <h4>x{cartItem.quantity}</h4>
                  </div>
                </div>
              ))}
              <hr />
              <div className="d-flex justify-content-between price">
                <h4>Tổng tiền</h4>
                <h3>${totalPrice}</h3>
              </div>
              <div className="d-flex justify-content-between price">
                <h4>Giảm giá</h4>
                <h3>${Math.ceil(totalPrice * (discount / 100))}</h3>
              </div>
              <hr />
              <div className="d-flex justify-content-between price">
                <h4>Còn lại</h4>
                <h3>${checkoutTotal}</h3>
              </div>
              <div className="d-flex justify-content-between price">
                <h4>Thuế GTGT</h4>
                <h3>${Math.ceil(checkoutTotal * 0.08)}</h3>
              </div>
              <hr />
              <div className="d-flex justify-content-between price">
                <h4>Cần thanh toán</h4>
                <h3>${checkoutTotal + Math.ceil(checkoutTotal * 0.08)}</h3>
              </div>

              <div className="d-grid gap-2 col-12 mx-auto mt-2 ">
                <button
                  className="btn confirmOrderButton"
                  type="button"
                  onClick={() => {
                    CompleteOrder(PayoutInfo, cartItems);
                    openPopupID("Checkout");

                  }}
                >
                  Xác nhận đơn
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};
export default PageCheckout;
