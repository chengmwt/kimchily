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
      <div>
        <p>
          Your order has been placed! We will reach out shortly to confirm your
          order.{" "}
        </p>
        <br />
        <p>
          If you need to make changes to your order please email{" "}
          <a
            style={{ textDecoration: "underline" }}
            href="mailto:kimchilykitchen@gmail.com"
          >
            kimchilykitchen@gmail.com
          </a>
        </p>
      </div>,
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

  const [payment, setPayment] = useState("");

  const [total, setTotal] = useState(0);
  const getTotal = (total) => {
    setTotal(total);
  };

  return (
    <div className="orderFormContainer">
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
        <OrderList delivery={delivery} getTotal={getTotal} />

        <div>
          <label className="contactFields">
            <h4>Name</h4>

            <input
              type="text"
              name="name"
              placeholder="(required)"
              autoComplete="given-name"
            />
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
              autoComplete="email"
              required
            />
          </label>
        </div>

        <br />

        <div id="deliveryRadio">
          <label>
            <input
              type="radio"
              name="delivery"
              value="Delivery"
              onChange={() => {
                setDelivery(true);
              }}
              required
            />
            <h4>Delivery</h4>
          </label>

          <label>
            <input
              type="radio"
              name="delivery"
              value="Pick up"
              onChange={() => {
                setDelivery(false);
              }}
              required
            />
            <h4>Pick up</h4>
          </label>
        </div>
        {delivery ? (
          <div id="takeout" className="freeDelivery">
            <h5>
              Free delivery to Newcastle, Bowmanville, Orono, and Newtonville on
              orders $35 or more.
            </h5>
          </div>
        ) : (
          ""
        )}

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

        <div className="paymentContainer">
          <div id="paymentRadio">
            <label>
              <input
                type="radio"
                name="payment"
                value="Cash"
                onChange={() => {
                  setPayment("Cash");
                }}
                required
              />
              <h4>Cash</h4>
            </label>

            <label className="etransferLabel">
              <input
                type="radio"
                name="payment"
                value="E-transfer"
                onChange={() => {
                  setPayment("E-transfer");
                }}
                required
              />
              <h4>E-transfer (kimchilykitchen@gmail.com)</h4>
            </label>
          </div>
        </div>

        <div className="buttonContainer">
          <button
            type="submit"
            className={isClicked ? "clicked" : "notClicked"}
            disabled={isClicked}
          >
            {isClicked ? "Order sent!" : "Send order"}
          </button>
        </div>
        <input
          type="hidden"
          name="Total"
          value={Intl.NumberFormat("en-CA", {
            style: "currency",
            currency: "CAD",
          }).format(total)}
        />
      </form>
    </div>
  );
}
