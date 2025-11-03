import { createContext, useContext, useEffect } from "react";
import { PopupContext } from "./PopupContext";
import { CartContext } from "../CartContext";
import { Link } from "react-router-dom";
const PopupContainer = () => {
  const { PopupData } = useContext(PopupContext);
  const { closeButton } = useContext(CartContext);
  return (
    <>
      <div className="popup-overlay">
        <div className="popup-content">
          <button className="btn closeButton" onClick={closeButton}>
            X
          </button>
          <img src={`/img/${PopupData.img}.png`} alt="" />
          <Link to={`${PopupData.src}`} onClick={closeButton}>
            <button className="btn popupButton"> {PopupData.name}</button>
          </Link>
        </div>
      </div>
    </>
  );
};
export default PopupContainer;
