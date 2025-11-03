import Header from "./Header";
import Footer from "./Footer";
import Slide from "./slide";
import { CartContext } from "../CartContext";
import { useContext, useEffect, useState } from "react";
import axios from "axios";

const PageReviewOrder = () => {
  const { checkoutTotal } =
    useContext(CartContext);
  const [OrderDetail, setOrderDetail] = useState({});
  useEffect(() => {
    axios.get("https://68d20016cc7017eec5423e03.mockapi.io/Order")
      .then((response) => setOrderDetail(response.data))
      .catch((er) => console.log(er))
  }, [])
  return (
    <>
      <Header />

      <section>
        <div className="container">
          <div className="d-flex flex-column align-items-center mt-5 mb-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="150"
              height="150"
              fill="currentColor"
              class="bi bi-check2-circle"
              viewBox="0 0 16 16"
            >
              <path d="M2.5 8a5.5 5.5 0 0 1 8.25-4.764.5.5 0 0 0 .5-.866A6.5 6.5 0 1 0 14.5 8a.5.5 0 0 0-1 0 5.5 5.5 0 1 1-11 0" />
              <path d="M15.354 3.354a.5.5 0 0 0-.708-.708L8 9.293 5.354 6.646a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0z" />
            </svg>
            <span className="reviewNotification">Đặt hàng thành công</span>
          </div>
          <div className="row d-flex gap-3 align-items-start justify-content-between">
            <div className="col-lg-7 col-12 ">
              <div className="OrderReview">
                <h2>Thông tin đơn hàng</h2>
                <hr />
                <div className="row customerReview d-flex gap-3 justify-content-between">
                  <div className="d-grid mb-4 mt-4 col-3 ">
                    <h4>Tên người nhận</h4>
                    <span>{OrderDetail.customerName}</span>
                  </div>
                  <div className="d-grid  mb-4 mt-4 col-3">
                    <h4>Thời gian đặt hàng</h4>
                    <span>{OrderDetail.createAt}</span>
                    <h4></h4>
                  </div>
                  <div className="d-grid  mb-3 mt-4 col-3">
                    <h4>Thời gian nhận hàng</h4>
                    <span>27/7/2025</span>
                    <h4>Lúc 12:00</h4>
                  </div>
                </div>

                <div className="row customerReview d-flex gap-3 justify-content-between">
                  <div className="d-grid mb-4 mt-4 col-3 ">
                    <h4>Địa chỉ:</h4>
                    <span>{OrderDetail.createAt}</span>
                  </div>
                  <div className="d-grid  mb-4 mt-4 col-3">
                    <h4>Số điện thoại:</h4>
                    <span>{OrderDetail.createAt}</span>
                  </div>
                  <div className="d-grid mb-4 mt-4 col-3 ">
                    <h4>Mã đơn hàng: </h4>
                    <span>{OrderDetail.customerPhone}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-12 OrderSummaryReview ">
              <h1>Chi phí</h1>
              <hr />
              <div className="row d-flex justify-content-between">
                <div className="d-flex flex-column orderTime col-5">
                  <h4>Thời gian đặt hàng</h4>
                  <span>22/7/2025</span>
                  <h4>Lúc 16:00</h4>
                </div>
                <div className="d-flex flex-column col-5 orderTime">
                  <h4>Thời gian nhận hàng</h4>
                  <span>27/7/2025</span>
                  <h4>Lúc 12:00</h4>
                </div>
              </div>
              <hr />
              <div className="d-flex justify-content-between orderTime">
                <h4>Tổng giá trị đơn hàng</h4>
                <h3>${checkoutTotal}</h3>
              </div>
              <div className="d-grid gap-2 col-12 mx-auto mt-2">
                <button className="btn downloadInvoice" type="button">
                  Tải xuống hoá đơn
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
export default PageReviewOrder;
