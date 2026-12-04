import React, { useState, useEffect } from "react";
import "./OrderList.css";

const OrderList = ({ delivery, getTotal }) => {
  const [regOrgQty, setRegOrgQty] = useState(0);
  const [lgOrgQty, setLgOrgQty] = useState(0);
  const [regAgedQty, setRegAgedQty] = useState(0);
  const [lgAgedQty, setLgAgedQty] = useState(0);
  const [regSpicyQty, setRegSpicyQty] = useState(0);
  const [lgSpicyQty, setLgSpicyQty] = useState(0);
  const [friedRiceQty, setFriedRiceQty] = useState(0);
  const [drumstickQty, setDrumstickQty] = useState(0);

  const regOrgPrice = 12;
  const lgOrgPrice = 16;
  const regAgedPrice = 13;
  const lgAgedPrice = 17;
  const regSpicyPrice = 13;
  const lgSpicyPrice = 17;
  const friedRicePrice = 13;
  const drumstickPrice = 2;

  const subtotal =
    regOrgPrice * regOrgQty +
    lgOrgPrice * lgOrgQty +
    regAgedPrice * regAgedQty +
    lgAgedPrice * lgAgedQty +
    regSpicyPrice * regSpicyQty +
    lgSpicyPrice * lgSpicyQty +
    friedRicePrice * friedRiceQty +
    drumstickPrice * drumstickQty;

  const deliveryFee = subtotal >= 35 ? 0 : delivery ? 3 : 0;

  const total = subtotal + deliveryFee;

  useEffect(() => getTotal(total), [subtotal, deliveryFee]);

  return (
    <div className="orderListContainer">
      {/* Kimchi Order List -------------------------------------------------- */}
      <div className="kimchiOrderList">
        <div className="kimchiOrderListHeader">
          <h3>Style</h3>
          <div className="orderSize">
            {/* 500g container */}
            <h3>Regular (500g)</h3>
          </div>
          <div className="orderSize">
            {/* 700g container */}
            <h3>Large (700g)</h3>
          </div>
        </div>
        <div className="orderListFresh">
          {/* Fresh Kimchi */}
          {/* <h3 className="soldOut">Original Kimchi</h3> */}
          <h4>Original Kimchi</h4>
          <div className="orderPrice">
            <h4>
              {Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
              }).format(regOrgPrice)}
              <input
                type="number"
                name="Original Kimchi (reg)"
                placeholder="qty"
                onChange={(e) => {
                  setRegOrgQty(e.target.value);
                }}
              />
            </h4>
          </div>
          <div className="orderPrice">
            <h4>
              {Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
              }).format(lgOrgPrice)}
              <input
                type="number"
                name="Original Kimchi (lg)"
                placeholder="qty"
                onChange={(e) => setLgOrgQty(e.target.value)}
              />
            </h4>
          </div>
        </div>
        <div className="orderListAged">
          {/* <h3 className="soldOut">Aged Kimchi</h3> */}
          <h4>Aged Kimchi</h4>
          {/* Aged Kimchi */}
          <div className="orderPrice">
            <h4>
              {Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
              }).format(regAgedPrice)}
              <input
                type="number"
                name="Aged Kimchi (reg)"
                placeholder="qty"
                onChange={(e) => setRegAgedQty(e.target.value)}
              />
            </h4>
          </div>
          <div className="orderPrice">
            <h4>
              {Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
              }).format(lgAgedPrice)}
              <input
                type="number"
                name="Aged Kimchi (lg)"
                placeholder="qty"
                onChange={(e) => setLgAgedQty(e.target.value)}
              />
            </h4>
          </div>
        </div>
        <div className="orderListSpicy">
          {/* <h3 className="soldOut">Extra Spicy Kimchi</h3> */}
          <h4>Extra Spicy Kimchi</h4>
          {/* Spicy Kimchi */}
          <div className="orderPrice">
            <h4>
              {Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
              }).format(regSpicyPrice)}
              <input
                type="number"
                name="Extra Spicy Kimchi (reg)"
                placeholder="qty"
                onChange={(e) => setRegSpicyQty(e.target.value)}
              />
            </h4>
          </div>
          <div className="orderPrice">
            <h4>
              {Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
              }).format(lgSpicyPrice)}
              <input
                type="number"
                name="Extra Spicy Kimchi (lg)"
                placeholder="qty"
                onChange={(e) => setLgSpicyQty(e.target.value)}
              />
            </h4>
          </div>
        </div>
      </div>

      {/* Food Order List -------------------------------------------------- */}

      <div className="foodOrderList">
        <div className="orderListKimchiFriedRice">
          {/* Fresh Kimchi */}
          {/* <h3 className="soldOut">Original Kimchi</h3> */}
          <h4>Kimchi Fried Rice</h4>
          <div className="orderPrice">
            <h4>
              {Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
              }).format(friedRicePrice)}
              <input
                type="number"
                name="Kimchi Fried Rice"
                placeholder="qty"
                onChange={(e) => setFriedRiceQty(e.target.value)}
              />
            </h4>
          </div>
          <div>
            <h4>
              (+ drumstick for{" "}
              {Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
              }).format(drumstickPrice)}
              )
            </h4>
          </div>
          <div className="orderPrice">
            <label>
              <input
                type="number"
                name="Drumstick"
                placeholder="qty"
                onChange={(e) => setDrumstickQty(e.target.value)}
              />
            </label>
          </div>
        </div>
        {/* <div className="orderListKimchiStew">
          <h3>Spicy Kimchi Chicken Stew</h3>
          <div className="orderPrice">
          <h4>$16.00 (+steamed rice for $1.00)</h4>
          </div>
          </div> */}
      </div>
      <div className="totalPriceContainer">
        <p>Subtotal:</p>
        <p>
          {Intl.NumberFormat("en-CA", {
            style: "currency",
            currency: "CAD",
          }).format(subtotal)}
        </p>
        <p style={{ opacity: "65%" }}>Delivery:</p>
        <p style={{ opacity: "65%" }}>
          {Intl.NumberFormat("en-CA", {
            style: "currency",
            currency: "CAD",
          }).format(deliveryFee)}
        </p>
        <p>Total:</p>
        <p>
          {Intl.NumberFormat("en-CA", {
            style: "currency",
            currency: "CAD",
          }).format(subtotal + deliveryFee)}
        </p>
      </div>
    </div>
  );
};

export default OrderList;
