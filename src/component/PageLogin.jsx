import { Component, useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import axios from "axios";
const Login = () => {
  useEffect(() => {
    document.title = "Đăng nhập";
  }, []);
  const [user, setUser] = useState([]);
  const [input, setInput] = useState([]);
  useEffect(() => {
    axios
      .get("https://6865209c5b5d8d03397fd10d.mockapi.io/UserData")
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  });

  const handlerInput = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };
  const isMatch = user.some(
    (item) =>
      (item.phoneNumber === input.User || item.email === input.User) &&
      item.password === input.password
  );
  const Login = () => {
    if (isMatch) {
      alert("Đăng nhập thành công!");
    } else {
      alert("Mật khẩu hoặc tài khoản sai!");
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
                <form action="" onSubmit={Login}>
                  <img class="mx-auto mb-3" src="/img/logo.png" alt="" />
                  <div class="input_box mt-4 mb-4">
                    <input
                      type="text"
                      class="Email col-12"
                      id="User"
                      name="User"
                      required
                      onChange={handlerInput}
                    />
                    <label for="">Email hoặc số điện thoại</label>
                  </div>
                  <div class="input_box mt-4 mb-4">
                    <input
                      type="password"
                      class="password col-12"
                      id="password"
                      name="password"
                      required
                      onChange={handlerInput}
                    />
                    <label for="">Mật khẩu</label>
                  </div>
                  <div class="row d-flex align-items-center Save_login mt-4 mb-4">
                    <div class="col-md-7 col-12 ">
                      <label for="Save_login">
                        <input type="checkbox" id="Save_login" />
                        <h5>Lưu thông tin đăng nhập</h5>
                      </label>
                    </div>
                    <div class="col-md-5 col-12 ">
                      <h5>Quên mật khẩu?</h5>
                    </div>
                  </div>
                  <div class="d-grid gap-2 col-12 mx-auto mt-3 mb-3">
                    <button
                      class="btn register_button"
                      style={{ textDecoration: "none", color: "#fff" }}
                      type="submit"
                    >
                      ĐĂNG NHẬP
                    </button>
                  </div>
                  <hr />
                  <Link
                    to="/register"
                    style={{ textDecoration: "none", color: "#fff" }}
                  >
                    <div class="d-grid gap-2 col-12 mx-auto mt-3">
                      <button class="btn register_button" type="button">
                        TẠO TÀI KHOẢN
                      </button>
                    </div>{" "}
                  </Link>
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
export default Login;
