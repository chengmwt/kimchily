import React from "react";
import "./Order.css";
import orderPageKimchi from "../constants/order_page_kimchi.webp";
import OrderForm from "./OrderForm";

const Order = () => {
  return (
    // Container for order page ----------------------------------------------------------
    <div className="orderContainer" id="order">
      {/* Wrapper for order page (omitting image) -------------------------------------- */}
      <div className="orderWrapper">
        <div className="orderHeader">
          <h1>Order</h1>
        </div>

        {/* Form for order page --------------------------------------------------------- */}
        <OrderForm />

        {/* Catering available message ---------------------------------------------- */}
        <div id="catering" className="catering">
          <h5>
            <span>Party platters also available. </span>
            <a href="#contact" style={{ fontWeight: 800 }}>
              Contact us
            </a>
            <span> to arrange for your event!</span>
          </h5>
        </div>
      </div>

      {/* Order page image ------------------------------------------------------- */}
      <div className="orderPictures">
        {" "}
        {/* Decorative image on the right side */}
        <img src={orderPageKimchi} alt="kimchi" />
      </div>
    </div>
  );
};

export default Order;
