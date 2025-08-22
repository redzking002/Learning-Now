import React, { useMemo } from "react";
import { UserCart } from "../../context/UseCartContext";

const SubTotalSideBar = () => {

  const {state:{cart}} = UserCart();

  const itemPrice = useMemo(() => cart.reduce((acc,curr)=>acc + curr.price * curr.quantity,0), [cart]);
  const discount = 70;
  const platformFee = 5;
  const totalAmount = itemPrice - discount + platformFee;


  return (
    <>
      <div className=" rounded-lg shadow-md p-6 w-full max-w-sm mx-auto h-full">
        <div>
          <h1 className="text-lg font-semibold mb-4 border-b pb-2">
            Price Details
          </h1>
          <div className="flex justify-between py-2 border-b">
            <p className="text-white">Price ({cart.length} item)</p>
            <p className="font-medium">{itemPrice} Rs</p>
          </div>
          <div className="flex justify-between py-2 border-b">
            <p className="text-white">Discount</p>
            <p className="text-green-600 font-medium">-{cart.length <=0 ? 0 : discount} Rs</p>
          </div>
          <div className="flex justify-between py-2 border-b">
            <p className="text-white">Platform Fee</p>
            <p className="font-medium">{cart.length <=0 ? 0 : platformFee} Rs</p>
          </div>
        </div>
        <div className="flex justify-between py-4 mt-4 border-t font-semibold text-lg">
          <p>Total Amount</p>
          <p>{cart.length <=0 ? 0 : totalAmount} Rs</p>
        </div>

        <div>
         {
          cart.length <= 0 ? '' : ( <button className="btn btn-outline btn-accent">Place Order</button>)
         }
        </div>
      </div>
    </>
  );
};

export default SubTotalSideBar;
