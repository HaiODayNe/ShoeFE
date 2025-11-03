import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../CartContext";
const Header = () => {
  const { cartItems } = useContext(CartContext);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartElement = (
    <div className="cartQuantity">
      <span className="orderQuantity">{totalQuantity}</span>
    </div>
  );

  const navs = [
    { tab: "Trang Chủ", path: "" },
    { tab: "Giới Thiệu", path: "about" },
    { tab: "Sản Phẩm", path: "product" },
    { tab: "Blog", path: "blog" },
    { tab: "Liên Hệ", path: "contact" },
  ];


  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 50) {
      setShow(false);
    } else {
      setShow(true);
    }
    setLastScrollY(currentScrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div style={{ paddingBottom: "85px" }}>
      <nav
        className={`navbar navbar-expand-lg navbar-light bg-light fixed-top transition-navbar ${show ? "navbar-show" : "navbar-hide"
          }`}
      >
        <div className="container">
          <a className="navbar-brand" href="#">
            <img src="/img/logo.png" alt="" />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav mx-auto me-auto mb-2 mb-lg-0">
              {navs.map((nav) => (
                <li className="nav-item mx-2" key={nav.path}>
                  <Link className="nav-link " to={`/${nav.path}`}>
                    {nav.tab}
                  </Link>
                </li>
              ))}
            </ul>
            <button className="btn btn-link p-0 text-dark mx-2">
              <Link>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: 20, height: 20, color: "#4E4E4E" }}
                  fill="currentColor"
                  className="bi bi-search"
                  viewBox="0 0 16 16"
                >
                  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                </svg>
              </Link>
            </button>
            <button className="btn btn-link p-0 text-dark mx-2">
              <Link to="/cart">
                <div className="cart ">
                  {totalQuantity >= 1 ? cartElement : ""}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ width: 20, height: 20, color: "#4E4E4E" }}
                    fill="currentColor"
                    className="bi bi-cart3"
                    viewBox="0 0 16 16"
                  >
                    <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l.84 4.479 9.144-.459L13.89 4zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
                  </svg>
                </div>
              </Link>
            </button>
            <button className="btn btn-link p-0 text-dark mx-2">
              <Link to="/login">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: 25, height: 25, color: "#4E4E4E" }}
                  fill="currentColor"
                  className="bi bi-person"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
                </svg>
              </Link>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};
export default Header;
