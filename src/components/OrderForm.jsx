import { useState } from "react";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input/input";
import OrderList from "./OrderList";
import "./OrderForm.css";
import { ToastContainer, toast } from "react-toastify";

export default function OrderForm() {
  const [result, setResult] = useState("");

  const [isClicked, setIsClicked] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "9239d7ac-4783-43c5-9893-97d8a6032737");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setResult(data.success ? orderSuccess : orderFailed);
  };

  const orderSuccess = () => {
    toast(
      <p>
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
    setIsClicked(true);
  };
  const orderFailed = () => {
    toast(
      <p>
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
    setIsClicked(true);
  };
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
              value="Delivery"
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
              value="Pick up"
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
                    name="Address"
                    autoComplete="address-line1"
                    placeholder="Street address (required)"
                    required
                  />
                  <input
                    type="text"
                    name="Unit Number"
                    autoComplete="address-line2"
                    placeholder="Apartment, suite, etc. (optional)"
                  />
                </div>
              </label>
              <label className="contactFields">
                <h4>City</h4>
                <div id="addressFields">
                  <input
                    type="text"
                    name="City"
                    autoComplete="address-level2"
                    placeholder="(required)"
                    required
                  />
                </div>
              </label>
            </div>
          )}
        </div>
        <div className="buttonContainer">
          <button
            type="submit"
            className={isClicked ? "clicked" : "notClicked"}
            disabled={isClicked}
          >
            {isClicked ? "Order sent!" : "Send your order!"}
          </button>
        </div>
      </form>
    </div>
  );
}
