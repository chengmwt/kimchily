import React from 'react'

const OrderButton = () => {
  return (
    <div className="orderButton">
              <a
                href="mailto:kimchilykitchen@gmail.com?subject=Your KIMCHILY Order&body=
    Please fill in your order details below%0D%0A%0D%0A
    Name:%20%0D%0A
    Contact Number:%20%0D%0A
    Delivery Address (or Pick Up):%20%0D%0A%0D%0A
    Your order quantities below %0D%0A%0D%0A
    KIMCHI MENU %20%0D%0A%0D%0A
    Original Kimchi (R): %20%0D%0A
    Original Kimchi (L): %20%0D%0A
    Aged Kimchi (R): %20%0D%0A
    Aged Kimchi (L): %20%0D%0A
    Extra Spicy Kimchi (R): %20%0D%0A
    Extra Spicy Kimchi (L): %20%0D%0A%0D%0A%0D%0A
    FOOD MENU %20%0D%0A%0D%0A
    Kimchi Fried Rice: %20%0D%0A
    (%2B soy-garlic drumstick): %20%0D%0A%0D%0A%0D%0A%20%0D%0A
    Thank you for your order!%0D%0A%0D%0A
    KIMCHILY"
    
              >
                
                <div className="button">
                  <h4>
                    {/* <MdMailOutline
                      size="2em"
                      id="phoneIcon"
                      style={{ marginRight: "3px" }}
                    /> */}
                    Click here to order!
                  </h4>
                  <h6>(by email)</h6>
                </div>
              </a>
            </div>
  )
}

export default OrderButton