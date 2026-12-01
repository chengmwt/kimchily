import { useState } from "react";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input/input";
import OrderList from "./OrderList";
import "./OrderForm.css";
import { ToastContainer, toast } from "react-toastify";

export default function OrderForm() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "9239d7ac-4783-43c5-9893-97d8a6032737");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    // setResult(data.success ? <p style={{}}>Your order has been placed! If you need to make changes to your order please email <a style={{textDecoration: 'underline'}} href="mailto:kimchilykitchen@gmail.com">kimchilykitchen@gmail.com</a></p> : <p>Your order could not be submitted. Please let us know at <a style={{textDecoration: 'underline'}} href="mailto:kimchilykitchen@gmail.com">kimchilykitchen@gmail.com</a></p>);
    setResult(data.success ? orderSuccess : orderFailed);
  };

  const orderSuccess = () =>
    toast(
      <p style={{}}>
        Your order has been placed! If you need to make changes to your order
        please email{" "}
        <a
          style={{ textDecoration: "underline" }}
          href="mailto:kimchilykitchen@gmail.com"
        >
          kimchilykitchen@gmail.com
        </a>
      </p>,
      { toastId: "unique-save-id" },
    );

  const orderFailed = () =>
    toast(
      <p style={{}}>
        ERROR: Your order could not be placed. Please let us know at{" "}
        <a
          style={{ textDecoration: "underline" }}
          href="mailto:kimchilykitchen@gmail.com"
        >
          kimchilykitchen@gmail.com
        </a>
      </p>,
      { toastId: "unique-save-id" },
    );

  const [value, setValue] = useState();

  const [delivery, setDelivery] = useState(null);

  return (
    <div>
      <ToastContainer
        position="top-center"
        autoClose={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable={false}
        theme="light"
      />

      <form
        onSubmit={onSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <OrderList />

        <div>
          <label className="contactFields">
            <h4>Name</h4>

            <input type="text" name="name" placeholder="(required)" required />
          </label>

          <label className="contactFields">
            <h4>Phone Number</h4>

            <PhoneInput
              country="CA"
              name="Phone Number"
              placeholder="(required)"
              value={value}
              onChange={setValue}
            />
          </label>

          <label className="contactFields">
            <h4>Email</h4>

            <input
              type="email"
              name="email"
              placeholder="(required)"
              required
            />
          </label>
        </div>

        <br />

        <div id="deliveryRadio">
          <label>
            <h4>Delivery</h4>
            <input
              type="radio"
              name="delivery"
              value="yes"
              checked={delivery === true}
              onChange={() => {
                setDelivery(true);
              }}
              required
            />
          </label>

          <label>
            <h4>Pick up</h4>
            <input
              type="radio"
              name="delivery"
              value="no"
              checked={delivery === false}
              onChange={() => {
                setDelivery(false);
              }}
              required
            />
          </label>
        </div>
        <div>
          {delivery && (
            <div>
              <label className="contactFields">
                <h4>Address</h4>
                <div id="addressFields">
                  <input
                    type="text"
                    name="addressLine1"
                    autoComplete="address-line1"
                    placeholder="Street address"
                    required
                  />
                  <input
                    type="text"
                    name="addressLine2"
                    autoComplete="address-line2"
                    placeholder="Apartment, suite, etc. (optional)"
                  />
                  <input
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="City"
                    required
                  />
                </div>
              </label>
            </div>
          )}
        </div>
        <div className="buttonContainer">
          <button type="submit" className="button">
            Send your order!
          </button>
        </div>
      </form>
    </div>
  );
}
