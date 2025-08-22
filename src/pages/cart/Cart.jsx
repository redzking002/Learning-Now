import React from "react";
import CartBody from "./CartBody";
import SubTotalSideBar from "./SubTotalSideBar";

const Cart = () => {
  return (
    <>
      <div className="flex w-full h-[calc(100vh-4rem)]">
        <div className="cartBody grid grid-cols-3 gap-8 p-4 overflow-y-auto max-[1220px]:grid-cols-2 max-[930px]:grid-cols-1 w-[calc(100vw-21rem)] ">
          <CartBody />
        </div>
        <div className="filterComponent fixed right-0 w-84 h-screen max-[560px]:hidden">
          <SubTotalSideBar />
        </div>
      </div>
    </>
  );
};

export default Cart;
