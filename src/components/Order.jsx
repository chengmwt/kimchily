import React from "react";
import "./Order.css";
import OrderList from "./OrderList";
import orderPageKimchi from "../constants/order_page_kimchi.webp";
import { PiMapPinDuotone } from "react-icons/pi";
import { FiPhone } from "react-icons/fi";
import { MdMailOutline } from "react-icons/md";
import { FaCar } from "react-icons/fa6";
import OrderForm from "./OrderForm";
import OrderButton from "./OrderButton";

const Order = () => {
  const phoneNumber = "6472102789";

  return (
    <div className="orderContainer" id="order">
      <div className="orderWrapper">
        <div className="orderHeader">
          <h1>Order</h1>
        </div>
        {/* <OrderList /> */}
        <OrderForm />
        {/* <OrderButton /> */}
        <div className="serviceAreas">
          <div id="catering" className="catering">
            <div>
              <h5>
                <span>Party platters also available. </span>
                <a href="#contact" style={{ fontWeight: 800 }}>
                  Contact us
                </a>
                <span> to arrange for your event!</span>
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="orderPictures">
        {" "}
        {/* Decorative image on the right side */}
        <img src={orderPageKimchi} alt="kimchi" />
      </div>
    </div>
  );
};

export default Order;
