import React from 'react'

const Checkout = ({subtotal, deliveryFee, total}) => {
  return (
    // Displays checkout subtotal, delivery, and total -------------------------------------------------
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
            }).format(total)}
          </p>
        </div>
  )
}

export default Checkout