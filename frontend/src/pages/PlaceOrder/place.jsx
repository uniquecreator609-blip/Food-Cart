import React, { useContext } from "react";
import "./place.css";
import { StoreContext } from "../../Context/StoreContext";
const Place = () => {
  const { getTotalAnount } = useContext(StoreContext);

  return (
    <form className="place">
      <div className="place-left">
        <p className="title">Delivery Information</p>
        <div className="multi-feild">
          <input type="text" placeholder="First name" />
          <input type="text" placeholder="Last name" />
        </div>
        <input type="email" placeholder="Email" />
        <input type="text" placeholder="Street" />
        <div className="multi-feild">
          <input type="text" placeholder="City" />
          <input type="text" placeholder="State" />
        </div>
        <div className="multi-feild">
          <input type="text" placeholder="Zip Code" />
          <input type="text" placeholder="Country" />
        </div>
        <input type="text" placeholder="Phone" />
      </div>
      <div className="place-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-detail">
              <p>Subtotal</p>
              <p>${getTotalAnount()}</p>
            </div>
            <hr />
            <div className="cart-total-detail">
              <p>Delivery Fee</p>
              <p>${getTotalAnount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-detail">
              <b>Total</b>
              <b>${getTotalAnount() === 0 ? 0 : getTotalAnount() + 2}</b>
            </div>
          </div>
          <button onClick={() => navigate("/place")}>
            Proceed To Checkout
          </button>
        </div>
      </div>
    </form>
  );
};

export default Place;
