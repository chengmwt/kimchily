import React, { useState, useEffect } from "react";
import "./OrderList.css";
import { Tooltip } from "react-tooltip";

const OrderList = ({ delivery, getTotal }) => {
  // Set qty for food items -------------------------------------------------------------
  const [regOrgQty, setRegOrgQty] = useState(0);
  const [lgOrgQty, setLgOrgQty] = useState(0);
  const [regAgedQty, setRegAgedQty] = useState(0);
  const [lgAgedQty, setLgAgedQty] = useState(0);
  const [regSpicyQty, setRegSpicyQty] = useState(0);
  const [lgSpicyQty, setLgSpicyQty] = useState(0);
  const [friedRiceQty, setFriedRiceQty] = useState(0);
  const [drumstickQty, setDrumstickQty] = useState(0);

  // Set price for food items -------------------------------------------------------------
  const regOrgPrice = 12;
  const lgOrgPrice = 16;
  const regAgedPrice = 13;
  const lgAgedPrice = 17;
  const regSpicyPrice = 13;
  const lgSpicyPrice = 17;
  const friedRicePrice = 13;
  const drumstickPrice = 2;

  // Calculate subtotal ------------------------------------------------------------------------
  const subtotal =
    regOrgPrice * regOrgQty +
    lgOrgPrice * lgOrgQty +
    regAgedPrice * regAgedQty +
    lgAgedPrice * lgAgedQty +
    regSpicyPrice * regSpicyQty +
    lgSpicyPrice * lgSpicyQty +
    friedRicePrice * friedRiceQty +
    drumstickPrice * drumstickQty;

  // Set delivery fee based on subtotal -----------------------------------------------------------------
  const deliveryFee = subtotal >= 35 ? 0 : delivery=="delivery" ? 3 : 0;

  // Calculate total -------------------------------------------------------------------------------
  const total = subtotal + deliveryFee;

  // Pass total to Order Form component total changes ------------------------------------------------
  useEffect(() => getTotal(total), [total]);

  // Set drumstick qty to 0 if fried rice is 0 ---------------------------------------------------
  useEffect(() => {
    friedRiceQty == 0 && setDrumstickQty(0);
  }, [friedRiceQty]);

  // Max drumstick qty tooltip ------------------------------------------------------------------
  const [tooltipOpen, setTooltipOpen] = useState(false);

  // Set tooltip open when drumstick qty exceeds 2 per fried rice ------------------------------
  useEffect(() => {
    drumstickQty > 2 * friedRiceQty &&
      friedRiceQty != 0 &&
      (setTooltipOpen(true), setDrumstickQty(2 * friedRiceQty));
  });

  // Close tooltip when clicking anywhere on page --------------------------------------------
  useEffect(() => {
    const handlePageClick = () => {
      setTooltipOpen(false);
    };

    document.addEventListener("click", handlePageClick);

    // Clean up the listener when the component unmounts
    return () => {
      document.removeEventListener("click", handlePageClick);
    };
  }, []);

  return (
    // Container for order list -------------------------------------------------
    <div
      className="orderListContainer"
      onFocus={() => setTooltipOpen(false)}
    >
      {/* Kimchi Order List -------------------------------------------------- */}
      <div className="kimchiOrderList">
        {/* Kimchi order list header ------------------------------------------------------------ */}
        <div className="kimchiOrderListHeader">
          <h3>Style</h3>
          <div className="orderSize">
            {/* 500g container header --------------------------------------------- */}
            <h3>Regular (500g)</h3>
          </div>
          <div className="orderSize">
            {/* 700g container header --------------------------------------------- */}
            <h3>Large (700g)</h3>
          </div>
        </div>

        {/* Kimchi order list items ------------------------------------------------------ */}
        {/* Original Kimchi ---------------------------------------------------------------*/}
        <div className="orderListFresh">
          {/* <h4 className="soldOut">Original Kimchi</h4> */}
          <h4>Original Kimchi</h4>

          {/* Regular size ------------------------------------------------------------------ */}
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
                // disabled
                onChange={(e) => {
                  setRegOrgQty(e.target.value);
                }}
              />
            </h4>
          </div>
          {/* Large size ------------------------------------------------------------------ */}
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
                // disabled
                onChange={(e) => setLgOrgQty(e.target.value)}
              />
            </h4>
          </div>
        </div>

        {/* Aged Kimchi ---------------------------------------------------------------*/}
        <div className="orderListAged">
          {/* <h4 className="soldOut">Aged Kimchi</h4> */}
          <h4>Aged Kimchi</h4>
          {/* Regular size ------------------------------------------------------------------ */}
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
                // disabled
                onChange={(e) => setRegAgedQty(e.target.value)}
              />
            </h4>
          </div>
          {/* Large size ------------------------------------------------------------------ */}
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
                // disabled
                onChange={(e) => setLgAgedQty(e.target.value)}
              />
            </h4>
          </div>
        </div>

        {/* Extra Spicy Kimchi ---------------------------------------------------------------*/}
        <div className="orderListSpicy">
          {/* <h4 className="soldOut">Extra Spicy Kimchi</h4> */}
          <h4>Extra Spicy Kimchi</h4>

          {/* Regular size ------------------------------------------------------------------ */}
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
                // disabled
                onChange={(e) => setRegSpicyQty(e.target.value)}
              />
            </h4>
          </div>
          {/* Large size ------------------------------------------------------------------ */}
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
                // disabled
                onChange={(e) => setLgSpicyQty(e.target.value)}
              />
            </h4>
          </div>
        </div>
      </div>

      {/* Food Order List -------------------------------------------------- */}

      <div className="foodOrderList">
        {/* Kimchi fried rice ------------------------------------------------------------- */}
        <div className="orderListKimchiFriedRice">
          {/* <h4 className="soldOut">Kimchi Fried Rice</h4> */}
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
                // disabled
                onChange={(e) => {
                  setFriedRiceQty(e.target.value);
                  setTooltipOpen(false);
                }}
              />
            </h4>
          </div>

          {/* Drumstick (only available when kimchi fried rice qty is 1 or more) --------------------- */}
          <h4>(add soy-garlic drumstick)</h4>
          {/* <h4 className="soldOut">Kimchi Fried Rice</h4> */}
          <div className="orderPrice">
            <h4>
              {Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
              }).format(drumstickPrice)}
              <input
                type="number"
                name="Drumstick"
                placeholder="qty"
                value={drumstickQty == 0 ? "qty" : drumstickQty}
                onChange={(e) => {
                  setDrumstickQty(e.target.value);
                  setTooltipOpen(false);
                }}
                disabled={friedRiceQty == 0 ? true : false}
                data-tooltip-id="maxDrumstickQty"
                data-tooltip-content={"Maximum 2 drumsticks per fried rice"}
              />

              {/* Tooltip ------------------------------------------------------------------------- */}
              <Tooltip
                id="maxDrumstickQty"
                isOpen={tooltipOpen}
                style={{ backgroundColor: "#921406", color: "#f4e1bd" }}
              />
            </h4>
          </div>
        </div>

        {/* <div className="orderListKimchiStew">
          <h3>Spicy Kimchi Chicken Stew</h3>
          <div className="orderPrice">
          <h4>$16.00 (+steamed rice for $1.00)</h4>
          </div>
          </div> */}
      </div>

      {/* Checkout subtotal, delivery, and total ------------------------------------------------- */}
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
