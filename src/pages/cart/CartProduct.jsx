import React from "react";
import { UserCart } from "../../context/UseCartContext";
import { AiTwotoneThunderbolt } from "react-icons/ai";
import Rating from "../../components/Rating";
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
const CartProduct = ({ cartDetails }) => {
  const { dispatch } = UserCart();

  const handleRemoveFromCart = () => {
    dispatch({
      type: "Remove_From_Cart",
      payload: cartDetails,
    });
  };

  const handleIncrement = () => {
    dispatch({
      type: "INCREMENT_PRODUCT_QUANTITY",
      payload: cartDetails,
    });
  };

  const handleDecrement = () => {
    if (cartDetails.quantity <= 1) return;
    dispatch({
      type: "DECREMENT_PRODUCT_QUANTITY",
      payload: cartDetails,
    });
  };
  return (
    <>
      <div className="card bg-base-100 w-92 shadow-sm">
        {/* product image */}
        <figure className="w-full h-66">
          <img
            className="w-full h-full object-cover"
            src={`${cartDetails.image}`}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          {/* product name */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="card-title line-clamp-1">
                {cartDetails.productName}
              </h2>
              <div
                className={`badge ${cartDetails.newItem && "badge-secondary"}`}
              >
                {cartDetails.newItem ? "new" : ""}
              </div>
            </div>
            <div className="flex gap-3 items-center">
              {" "}
              <button className="btn btn-square" onClick={handleIncrement}>
                <FaPlus />
              </button>
              {/* quantity */}
              <p className="text-xl font-semibold">{cartDetails.quantity}</p>
              <button className="btn btn-square" onClick={handleDecrement}>
                <FaMinus />
              </button>
            </div>
          </div>

          {/* product description */}
          <p>{cartDetails.productDescription}</p>

          {/* product price */}
          <p>
            <strong>{cartDetails.price}</strong> Rs
          </p>

          {/* product in stock */}
          <div>
            {cartDetails.inStock ? (
              <p className="text-green-500">
                {cartDetails.inStock} items left...!!
              </p>
            ) : (
              <p className="text-red-500">Out of stock</p>
            )}
          </div>

          {/* product fast delivery */}
          <div>
            {cartDetails.fastDelivery ? (
              <p className="text-yellow-500 flex items-center gap-2">
                Fast Delivery <AiTwotoneThunderbolt />
              </p>
            ) : (
              <p className="text-blue-500">Standard Delivery</p>
            )}
          </div>

          {/* product Rating */}

          <div className="my-3">
            <Rating defaultRating={cartDetails.ratings} />
          </div>

          {/* Add to cart and Remove from cart */}
          <div className="card-actions justify-end">
            <button
              className="btn btn-outline btn-error "
              onClick={handleRemoveFromCart}
            >
              Remove from Cart
            </button>
            <button className="btn btn-outline btn-accent">Buy Now</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartProduct;
