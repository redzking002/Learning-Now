import React from "react";
import { UserCart } from "../../context/UseCartContext";
import CartProduct from "./CartProduct";
import { useNavigate } from "react-router-dom";

const CartBody = () => {

  const {
    state: { cart },
  } = UserCart();

  const nagivate = useNavigate();


  return (
    <>
      {cart.length <= 0 ? (
        <div className="flex flex-col items-center  justify-center h-full col-span-3 w-full">
          <h1 className="text-2xl font-semibold text-gray-700">
            Your Cart is Empty
          </h1>
          <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded" onClick={()=>{nagivate('/')}}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          {cart.map((cartDetails) => (
            <div key={cartDetails.id}>
              <CartProduct cartDetails={cartDetails} />
            </div>
          ))}
        </>
      )}
    </>
  );
};

export default CartBody;
