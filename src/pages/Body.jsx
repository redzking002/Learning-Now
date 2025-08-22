import React from "react";
import { UserCart } from "../context/UseCartContext";
import ProductCard from "../components/ProductCard";

const Body = () => {
  const {
    state: { products },
  } = UserCart();

  return (
    <>
      {products?.length <= 0 ? (
        <div className="flex items-center justify-center col-span-3 w-[calc(100vw-21rem)]">
          <p className="text-3xl text-red-400">Searched Products not available...!!</p>
        </div>
      ) : (
        products.map((product) => (
          <div key={product.id}>
            <ProductCard product={product} />
          </div>
        ))
      )}
    </>
  );
};

export default Body;
