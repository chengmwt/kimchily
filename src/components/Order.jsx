import React from "react";
import "./Order.css";
import OrderList from "./OrderList";
import orderPageKimchi from "../constants/order_page_kimchi.webp";
import { PiMapPinDuotone } from "react-icons/pi";
import { FiPhone } from "react-icons/fi";
import { MdMailOutline } from "react-icons/md";
import { FaCar } from "react-icons/fa6";
import OrderForm from './OrderForm'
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
          <div className="inlineOrder">
            {/* <div>
              <a href={`tel:${phoneNumber}`} title="Phone Number">
                <FiPhone size="2em" id="phoneIcon" />
              </a>
            </div>
            /* <div>
              <h5>
                You can also text or us at (647)210-2789 to place your order
                (10:00AM to 2:00PM)
              </h5>
            </div> */}
          </div>
          <div id="takeout" className="inlineOrder">
            <div>
              <FaCar
                color="white"
                size="1.5em"
                style={{ marginRight: "6px" }}
              />
            </div>

            {/* <div>
              <h5>Curbside pickup available during business hours</h5>
            </div>
          </div>
          <div>
            <h5>
              Same day delivery between 6PM to 7PM. <br /> */}
            <h5>
              Delivery charge of $3 to Newcastle, Bowmanville, and Orono. Free
              delivery on orders of $35 or more.
            </h5>
          </div>
          <div id="takeout" className="inlineOrder">
            <h5>
              <a href="#hours">
                <PiMapPinDuotone
                  color="white"
                  size="2em"
                  style={{ marginRight: "3px" }}
                />
                Pick up available by appointment only
              </a>
            </h5>
          </div>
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
