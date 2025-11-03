import { Component, useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Login from "./PageLogin";
import { Link } from "react-router-dom";
import Validator from "../validator";
import axios from "axios";
const SignUp = () => {
  useEffect(() => {
    document.title = "Đăng ký";
  }, []);
  useEffect(() => {
    Validator({
      form: "#form-1",
      errorSelector: ".form-message",
      rules: [
        Validator.isRequired("#firstname"),
        Validator.isRequired("#lastname"),
        Validator.isRequired("#phoneNumber"),
        Validator.isRequired("#password"),
        Validator.isRequired("#rePassword"),
        Validator.isEmail("#Email"),
      ],
    });
  }, []);

  const [userInfo, setUserInfo] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    password: "",
    rePassword: "",
  });
  const [userList, setUserList] = useState([]);
  useEffect(() => {
    axios
      .get("https://6865209c5b5d8d03397fd10d.mockapi.io/UserData")
      .then((res) => setUserList(res.data))
      .catch((err) => console.log(err));
  });
  const handlerChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((prev) => ({ ...prev, [name]: value }));
  };
  const isMatch = userList.some(
    (item) =>
      item.email === userInfo.email || item.phoneNumber === userInfo.phoneNumber
  );
  const Resgister = async (e) => {
    e.preventDefault();
    if (
      !userInfo.firstName ||
      !userInfo.lastName ||
      !userInfo.phoneNumber ||
      !userInfo.email ||
      !userInfo.password ||
      !userInfo.rePassword
    ) {
      alert("Hãy nhập đầy đủ thông tin!");
      return;
    } else if (userInfo.rePassword !== userInfo.password) {
      alert("Mật khẩu chưa trùng khớp!");
      return;
    } else if (isMatch) {
      alert("Số điện thoại hoặc Email đã được sử dụng!");
      return;
    }
    try {
      await axios.post(
        "https://6865209c5b5d8d03397fd10d.mockapi.io/UserData",
        userInfo
      );
      setUserInfo({
        firstName: "",
        lastName: "",
        phoneNumber: "",
        email: "",
        password: "",
        rePassword: "",
      });
      alert("Tạo tài khoản thành công");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Header />
      <section>
        <div class="container">
          <div class="row justify-content-center ">
            <div class="col-xl-5 col-lg-8 col-md-10 col-12 mt-5">
              <div class="login_form p-5 ">
                <form
                  action=""
                  id="form-1"
                  className="form"
                  method="POST"
                  onSubmit={Resgister}
                >
                  <img class="mx-auto mb-3" src="/img/logo.png" alt="" />
                  <div class="row mt-5 mb-5">
                    <div class="input_box col-6">
                      <input
                        for="firstName"
                        type="text"
                        class="Email col-12 "
                        id="firstName"
                        name="firstName"
                        required
                        value={userInfo.firstName}
                        onChange={handlerChange}
                      />
                      <label class="ps-2 form-label" for="firstname">
                        Họ
                      </label>
                      <span class="ps-2 form-message"></span>
                    </div>
                    <div class="input_box col-6">
                      <input
                        for="lastName"
                        type="text"
                        class="password col-12 "
                        id="lastName"
                        name="lastName"
                        value={userInfo.lastName}
                        required
                        onChange={handlerChange}
                      />
                      <label class="ps-2 form-label" for="lastname">
                        Tên
                      </label>
                      <span class="ps-2 form-message"></span>
                    </div>
                  </div>
                  <div class="input_box mt-5 mb-5">
                    <input
                      type="string"
                      class="Email col-12 "
                      id="phoneNumber"
                      name="phoneNumber"
                      required
                      value={userInfo.phoneNumber}
                      onChange={handlerChange}
                    />
                    <label className="form-label" for="phoneNumber">
                      Số điện thoại
                    </label>
                    <span class="ps-2 form-message"></span>
                  </div>
                  <div class="input_box mt-5 mb-5">
                    <input
                      type="text"
                      class="password col-12 form-label"
                      id="email"
                      name="email"
                      required
                      value={userInfo.email}
                      onChange={handlerChange}
                    />
                    <label for="address" className="form-label">
                      Email
                    </label>
                    <span class="ps-2 form-message" for=""></span>
                  </div>
                  <div class="input_box mt-5 mb-5">
                    <input
                      type="password"
                      class="Email col-12 form-label"
                      id="password"
                      name="password"
                      required
                      value={userInfo.password}
                      onChange={handlerChange}
                    />
                    <label className="form-label" for="password">
                      Mật khẩu
                    </label>
                    <span class="ps-2 form-message" for=""></span>
                  </div>
                  <div class="input_box mt-5 mb-5">
                    <input
                      type="password"
                      class="password col-12 form-label"
                      id="rePassword"
                      name="rePassword"
                      required
                      value={userInfo.rePassword}
                      onChange={handlerChange}
                    />
                    <label className="form-label" for="rePassword">
                      Nhập lại mật khẩu
                    </label>
                    <span class="ps-2 form-message" for=""></span>
                  </div>

                  <div class="d-grid gap-2 col-12 mx-auto mt-5 mb-5">
                    <button class="btn register_button" type="submit">
                      TẠO TÀI KHOẢN
                    </button>
                  </div>
                  <div class="d-grid gap-2 col-12 mx-auto ">
                    <Link
                      to="/login"
                      style={{ textDecoration: "none", color: "#fff" }}
                    >
                      <h5 class="toLogin text-center">Bạn đã có tài khoản?</h5>
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};
export default SignUp;
