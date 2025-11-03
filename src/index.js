import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "./modify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./validator.js";
import { CartProvider } from "./CartContext.js";
import PopupContext from "./component/PopupContext.jsx";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Router>
      <CartProvider>
        <PopupContext>
          <App />
        </PopupContext>
      </CartProvider>
    </Router>
  </React.StrictMode>
);

reportWebVitals();
