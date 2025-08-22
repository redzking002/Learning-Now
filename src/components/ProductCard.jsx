import React from "react";
import { AiTwotoneThunderbolt } from "react-icons/ai";
import Rating from "../components/Rating";
import { UserCart } from "../context/UseCartContext";
const ProductCard = ({ product }) => {

  const {
    state: { cart },
    dispatch,
  } = UserCart();

  const handleAddToCart = () => {
    dispatch({
      type: "Add_To_Cart",
      payload: product,
    });
  };

  const handleRemoveFromCart = () => {
    dispatch({
      type: "Remove_From_Cart",
      payload: product,
    });
  };

  
  return (
    <>
      <div className="card bg-base-100 w-92 shadow-sm">
        {/* product image */}
        <figure className="w-full h-66">
          <img
            className="w-full h-full object-cover"
            src={`${product.image}`}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title ">
            {/* product name */}
            {product.productName}
            <div className={`badge ${product.newItem && "badge-secondary"}`}>
              {product.newItem ? "new" : ""}
            </div>
          </h2>

          {/* product description */}
          <p>{product.productDescription}</p>

          {/* product price */}
          <p>
            <strong>{product.price}</strong> Rs
          </p>

          {/* product in stock */}
          <div>
            {product.inStock ? (
              <p className="text-green-500">
                {product.inStock} items left...!!
              </p>
            ) : (
              <p className="text-red-500">Out of stock</p>
            )}
          </div>

          {/* product fast delivery */}
          <div>
            {product.fastDelivery ? (
              <p className="text-yellow-500 flex items-center gap-2">
                Fast Delivery <AiTwotoneThunderbolt />
              </p>
            ) : (
              <p className="text-blue-500">Standard Delivery</p>
            )}
          </div>

          {/* product Rating */}

          <div className="my-3">
            <Rating defaultRating={product.ratings} />
          </div>

          {/* Add to cart and Remove from cart */}
          <div className="card-actions justify-end">
            {cart.some((prod) => prod.id === product.id) ? (
              <button
                className="btn btn-outline btn-error "
                onClick={handleRemoveFromCart}
              >
                Remove from Cart
              </button>
            ) : (
              <button
                className="btn btn-outline btn-accent"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            )}

            <button className="btn btn-outline btn-accent" onClick={()=>alert("Try to implement a fake buy now logic...!!!")}>Buy Now</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
