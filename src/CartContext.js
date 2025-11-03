import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
export const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const dataCart = localStorage.getItem("cartItems");
    return dataCart ? JSON.parse(dataCart) : [];
  });
  const [isOpen, setIsOpen] = useState(false);

  const totalPrice = cartItems.reduce(
    (total, currentItem) => total + Math.ceil(currentItem.price) * currentItem.quantity,
    0
  );
  const addToCart = (product, quantityValue) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        if (quantityValue) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantityValue }
              : item
          );
        } else {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
      } else {
        if (quantityValue) {
          return [...prev, { ...product, quantity: quantityValue }];
        } else {
          return [...prev, { ...product, quantity: 1 }];
        }
      }
    });
    setIsOpen(true);
    setTimeout(() => {
      setIsOpen(false);
    }, 2000);
  };
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);
  const SubmitOrder = (navigate, cartItems) => {
    if (cartItems.length > 0) {
      navigate("/checkout");
    } else {
      setIsOpen(true);
      setTimeout(() => {
        setIsOpen(false);
      }, 2000);
    }
  };

  const closeButton = () => {
    setIsOpen(false);
  };

  const increaseQuantity = (productId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        productId === item.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };
  const decreaseQuantity = (productId) => {
    setCartItems((prevItem) =>
      prevItem.map((item) =>
        productId === item.id && item.quantity > 1
          ? {
            ...item,
            quantity: item.quantity - 1,
          }
          : item
      )
    );
  };
  const removeOrder = (productId) => {
    if (cartItems.length !== 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
    }
  };
  const [coupon, setCoupon] = useState([]);//coupon tu api
  const [InputCoupon, setInputCoupon] = useState(0);//coupon nguoi dung nhap
  const [discount, setDiscount] = useState(0);//% giam gia
  const [couponMessage, setCouponMessage] = useState("");
  useEffect(() => {
    axios
      .get("https://6865209c5b5d8d03397fd10d.mockapi.io/Coupon")
      .then((res) => setCoupon(res.data))
      .catch((err) => console.log(err));
  }, []);
  const handlerCoupon = (e) => {
    setInputCoupon(e.target.value);
  };
  const matchCoupon = coupon.find((item) => item.name === InputCoupon);
  const checkCoupon = () => {
    if (matchCoupon) {
      setDiscount(matchCoupon.coupon);
      setCouponMessage("");
      return;
    } else if (InputCoupon === "") {
      setDiscount(0);
      setCouponMessage("");
      return;
    } else {
      setCouponMessage("Mã giảm giá sai hoặc đã hết hạn");
    }
  };
  const checkoutTotal = Math.ceil(totalPrice * (1 - discount / 100));
  const [PayoutInfo, setPayoutInfo] = useState(() => {
    const valuePayout = localStorage.getItem("PayoutInfo");
    return valuePayout ? JSON.parse(valuePayout) : {};
  });
  const handlerPayoutInfo = (e) => {
    const { name, value } = e.target;
    setPayoutInfo((prev) => ({ ...prev, [name]: value }));
  };

  const CompleteOrder = async (PayoutInfo, cartItems, matchCoupon) => {
    if (PayoutInfo.hasOwnProperty('customerName') &&
      PayoutInfo.hasOwnProperty('customerPhone') &&
      PayoutInfo.hasOwnProperty('customerAddress')) {
      try {
        const res = await axios.post(
          "https://68d20016cc7017eec5423e03.mockapi.io/Order", {
          customer: PayoutInfo,
          item: cartItems,
          total: checkoutTotal,
          coupon: {
            name: InputCoupon || null,
            discount: discount || 0
          },
          createAt: new Date().toISOString(),
        }
        ); setIsOpen(true);
        setCartItems([]);
        localStorage.removeItem("cartItems");
        localStorage.removeItem("PayoutInfo");

      }
      catch (er) {
        console.er("lỗi", er);
      }
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        decreaseQuantity,
        increaseQuantity,
        removeOrder,
        handlerCoupon,
        discount,
        checkCoupon,
        totalPrice,
        checkoutTotal,
        isOpen,
        closeButton,
        setIsOpen,
        SubmitOrder,
        couponMessage,
        handlerPayoutInfo,
        PayoutInfo
        , CompleteOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
