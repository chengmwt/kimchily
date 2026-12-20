import { useState } from "react";
import "react-phone-number-input/style.css";
import "./OrderForm.css";
import PhoneInput from "react-phone-number-input/input";
import OrderList from "./OrderList";
import { ToastContainer, toast } from "react-toastify";
import Checkout from "./Checkout"

export default function OrderForm() {
  // Sending form to email to web3form -------------------------------------------------
  const [result, setResult] = useState("");

  const handleSendData = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    // API key -------------------------------------------------------------------------
    formData.append("access_key", "9239d7ac-4783-43c5-9893-97d8a6032737");

    // Append user entered name to web3form email subject ---------------------------------
    const emailOrderName = formData.get("name");
    const emailSubject = `New order from ${emailOrderName}`;
    formData.append("subject", emailSubject);

    // Filter out blank qty values of food items ------------------------------------------
    const filteredFormData = Object.fromEntries(
      [...formData].filter(([, val]) => String(val).trim() !== ""),
    );

    // Post form data using application/json ---------------------------------------------
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(filteredFormData),
    });

    const data = await response.json();
    setResult(
      data.success
        ? () => {
            orderSuccess();
          }
        : orderFailed,
    );
  };

  // Toastify messages (success, failed, no items selected) -------------------------------------------
  const orderSuccess = () => {
    toast(
      <div>
        <h4 style={{ marginBottom: "20px" }}>We've got your order!</h4>
        <p>
          {`We will reach out shortly to confirm your 
          ${delivery} timing.`}{" "}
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
      { containerId: "sent", toastId: "success" },
    );
    setIsClicked(true);
  };
  const orderFailed = () => {
    toast(
      <div>
        <p>
          ERROR: Your order could not be placed. Please reach out to us at{" "}
          <a
            style={{ textDecoration: "underline" }}
            href="mailto:kimchilykitchen@gmail.com"
          >
            kimchilykitchen@gmail.com
          </a>
        </p>
      </div>,
      { containerId: "sent", toastId: "failed" },
    );
    setIsClicked(true);
  };
  const noItemSelected = (event) => {
    event.preventDefault();
    toast(
      <div>
        <p>Please select at least one item</p>
      </div>,
      { containerId: "notSent", toastId: "noItemSelected" },
    );
  };

  // Set disabled state for order button after pressing once ---------------------------
  const [isClicked, setIsClicked] = useState(false);

  // Set phone number for PhoneInput component ---------------------------------------
  const [phoneNumber, setPhoneNumber] = useState();

  // Set delivery or pickup ------------------------------------------------------------
  const [delivery, setDelivery] = useState("");

  // Set cash or e-transfer ---------------------------------------------------------
  const [payment, setPayment] = useState("");

  // Get subtotal from OrderList -------------------------------------------------------
  const [subtotal, setSubtotal] = useState(0);
  const getSubtotal = (subtotal) => {
    setSubtotal(subtotal);
  };

  // Set delivery fee based on subtotal ($35 order free delivery) ----------------------------------------
  const deliveryFee = subtotal >= 35 ? 0 : delivery == "delivery" ? 3 : 0;

  // Calculate total -------------------------------------------------------------------------------
  const total = subtotal + deliveryFee;

  return (
    // Container for order form ---------------------------------------------------
    <div className="orderFormContainer">
      {/* Order form ----------------------------------------------------------- */}
      <form
        onSubmit={subtotal == 0 ? noItemSelected : handleSendData}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Order list component (passing delivery state and retreiving checkout total from component) --- */}
        <OrderList getSubtotal={getSubtotal} />

        {/* Display checkout section (pass subtotal, delivery fee, and total) --------------------------- */}
        <Checkout subtotal={subtotal} deliveryFee={deliveryFee} total={total}/>
        

        {/* Contact Info --------------------------------------------------------------------------- */}
        {/* Name --------------------------------------------------------------- */}
        <div className="contactInfo">
          <label className="contactFields">
            <h4>Name</h4>

            <input
              type="text"
              name="firstName"
              placeholder="(required)"
              autoComplete="given-name"
              required
            />
          </label>

          {/* Phone number ----------------------------------------------------- */}
          <label className="contactFields">
            <h4>Phone Number</h4>

            <PhoneInput
              country="CA"
              name="Phone Number"
              placeholder="(required)"
              value={phoneNumber}
              onChange={setPhoneNumber}
              required
            />
          </label>

          {/* Email ----------------------------------------------------------- */}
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

        {/* Delivery Info --------------------------------------------------------------------------- */}

        {/* Pick up or delivery ----------------------------------- */}
        <div id="deliveryRadio">
          <label>
            <input
              type="radio"
              name="delivery"
              value="Delivery"
              onChange={() => {
                setDelivery("delivery");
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
                setDelivery("pickup");
              }}
              required
            />
            <h4>Pick up</h4>
          </label>
        </div>

        {/* Display address form fields or pick up location based on delivery state selection -------------------------------------------- */}
        <div>
          {delivery == "delivery" ? (
            <div>
              <div id="takeout" className="freeDelivery">
                <h5>
                  Free delivery to Newcastle, Bowmanville, Orono, and
                  Newtonville on orders $35 or more.
                </h5>
              </div>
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
          ) : delivery == "pickup" ? (
            <div style={{ marginLeft: "20px" }}>
              <div className="map">
                <div className="address">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=KIMCHILY&query_place_id=ChIJ_0K-jPCp1YkRy9ho1b7Yxvw"
                    target="_blank"
                  >
                    <p>11 Rogerson St</p>
                    <p>Newcastle, ON L1B 0W4</p>
                  </a>
                </div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1436.972274279847!2d-78.6017654!3d43.9191221!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d5a9f08cbe42ff%3A0xfcc6d8bed568d8cb!2sKIMCHILY!5e0!3m2!1sen!2sca!4v1769881281753!5m2!1sen!2sca"
                  width="80%"
                  height="150px"
                  style={{ border: 0 }}
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          ) : (
            ""
          )}
        </div>

        {/* Payment Info ------------------------------------------------------------------------------------ */}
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

        {/* Send order button ---------------------------------------------------------------- */}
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

      {/* Toast message after order is sent ------------------------------------------------- */}
      <ToastContainer
        position="top-center"
        containerId="sent"
        autoClose={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable={false}
        theme="light"
        closeButton={false}
      />

      {/* Toast message if checkout total is 0 ------------------------------------------------ */}
      <ToastContainer
        position="top-right"
        containerId="notSent"
        autoClose={4000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        pauseOnHover={false}
        theme="light"
        closeButton={false}
      />
    </div>
  );
}
