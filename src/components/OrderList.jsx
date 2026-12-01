import React, { useState } from "react";
import "./OrderList.css";

// function handleSubmit(e) {
//   // Prevent the browser from reloading the page
//   e.preventDefault();
//   console.log(deliveryRequired)

// // Read the form data
// const form = e.target;
// const formData = new FormData(form);

// // // Or you can work with it as a plain object:
// // const formJson = Object.fromEntries(formData);
// // console.log(formJson);

// // window.location.href = "mailto:muffinccc@gmail.com"

// const OrderForm = {
//   name: formData.get("name"),
//   phone: formData.get("phone number"),
//   address: formData.get("address"),
//   delivery: formData.get("radioButton"),
//   originalSmall: formData.get("originalS"),
//   originalLarge: formData.get("originalL"),
//   AgedSmall: formData.get("agedS"),
//   AgedLarge: formData.get("agedL"),
//   SpicySmall: formData.get("spicyS"),
//   SpicyLarge: formData.get("spicyL"),
// };

// console.log(OrderForm);

// window.location.href = "mailto:muffinccc@gmail.com?body=${OrderForm}"
// }

const OrderList = () => {
  const [regOrgQty, setRegOrgQty] = useState(0);
  const [lgOrgQty, setLgOrgQty] = useState(0);
  const [regAgedQty, setRegAgedQty] = useState(0);
  const [lgAgedQty, setLgAgedQty] = useState(0);
  const [regSpicyQty, setRegSpicyQty] = useState(0);
  const [lgSpicyQty, setLgSpicyQty] = useState(0);
  const [friedRiceQty, setFriedRiceQty] = useState(0);
  const [drumstick, setDrumstick] = useState(null);

  return (
    <div className="orderListContainer">
      {/* Kimchi Order List -------------------------------------------------- */}
      <div className="kimchiOrderList">
        <div className="kimchiOrderListHeader">
          <h3>Style</h3>
          <div className="orderSize">
            {/* 400g container */}
            <h3>Regular (500g)</h3>
          </div>
          <div className="orderSize">
            {/* 600g container */}
            <h3>Large (700g)</h3>
          </div>
        </div>
        <div className="orderListFresh">
          {/* Fresh Kimchi */}
          {/* <h3 className="soldOut">Original Kimchi</h3> */}
          <h3>Original Kimchi</h3>
          <div className="orderPrice">
            <h4>
              $12.00
              <input
                type="number"
                name="Original Kimchi (reg)"
                placeholder="qty"
                onChange={(e) => setRegOrgQty(e.target.value)}
              />
            </h4>
          </div>
          <div className="orderPrice">
            <h4>
              $16.00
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
          <h3>Aged Kimchi</h3>
          {/* Aged Kimchi */}
          <div className="orderPrice">
            <h4>
              $13.00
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
              $17.00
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
          <h3>Extra Spicy Kimchi</h3>
          {/* Spicy Kimchi */}
          <div className="orderPrice">
            <h4>
              $13.00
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
              $17.00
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
          <h3 style={{marginBottom: 5}}>Kimchi Fried Rice</h3>
          <div className="orderPrice">
            <h4>
              $13.00
              <input
                type="number"
                name="Kimchi Fried Rice"
                placeholder="qty"
                onChange={(e) => setFriedRiceQty(e.target.value)}
              />
            </h4>
          </div>
          <div>
            <h4>(+ drumstick for $2.00)</h4>
          </div>
          <div className="orderPrice">
            <label>
              <h5>Yes</h5>
              <input
                type="radio"
                name="drumstick"
                value="Yes"
                checked={drumstick === true}
                onChange={() => {
                  setDrumstick(true);
                  console.log(delivery);
                }}
                required
              />
            </label>

            <label>
              <h5>No</h5>
              <input
                type="radio"
                name="drumstick"
                value="No"
                checked={drumstick === false}
                onChange={() => {
                  setDrumstick(false);
                  console.log(delivery);
                }}
                required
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
    </div>
  );
};

export default OrderList;
