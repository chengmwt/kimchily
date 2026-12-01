import { useState } from "react";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input/input";
import OrderList from "./OrderList";
import "./OrderForm.css";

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
    setResult(data.success ? "Success!" : "Error");
  };

  const [value, setValue] = useState();

  const [delivery, setDelivery] = useState(null);

  return (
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

          <input type="text" name="name" required />
        </label>

        <label className="contactFields">
          <h4>Phone Number</h4>

          <PhoneInput
            country="CA"
            name="Phone Number"
            placeholder="(555) 555-5555"
            value={value}
            onChange={setValue}
          />
        </label>

        <label className="contactFields">
          <h4>Email</h4>

          <input type="email" name="email" required />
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
              console.log(delivery);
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
              console.log(delivery);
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

      <button type="submit">Submit</button>
      <p>{result}</p>
    </form>
  );
}
