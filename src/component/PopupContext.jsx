import { createContext, useContext, useEffect, useState } from "react";
import { CartContext } from "../CartContext";
import { Link } from "react-router-dom";
export const PopupContext = createContext();
function PopupProvider({ children }) {
  const [PopupData, setPopupData] = useState([]);
  const { closeButton, isOpen, setIsOpen } = useContext(CartContext);
  const popups = [
    {
      name: "XEM GIỎ HÀNG",
      img: "THEMGIOHANG",
      src: "/cart",
      id: "addToCart",
    },
    {
      name: "TÌM SẢN PHẨM",
      img: "NOPE",
      src: "/product",
      id: "confirmOrder",
    },
    { name: "ĐƠN CỦA BẠN", img: "DATHANG", src: "/review", id: "Checkout" },
  ];
  useEffect(() => {
    const handlerKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handlerKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handlerKeyDown);
    };
  }, [isOpen]);
  const openPopupID = (id) => {
    setPopupData(() => popups.find((prev) => prev.id === id));
  };


  return (
    <PopupContext.Provider value={{ openPopupID, PopupData }}>
      {children}
    </PopupContext.Provider>
  );
}
export default PopupProvider;
