import { Link, useNavigate } from "react-router-dom";
import { IoMenu } from "react-icons/io5";
import FilterBar from "../pages/FilterBar";
import { IoClose } from "react-icons/io5";
import { UserCart } from "../context/UseCartContext";
import { useEffect, useState, useMemo, useRef } from "react";

const Header = () => {
  const [searchValue, setSearchValue] = useState("");

  const {
    state: { cart, unfilteredProducts },
    dispatch,
  } = UserCart();

  const navigate = useNavigate();

  const unfilteredProductsRef = useRef(unfilteredProducts);
  unfilteredProductsRef.current = unfilteredProducts;

  // In your Header component
  useEffect(() => {
    const debounce = setTimeout(() => {
      const filteredItem = searchValue.trim()
        ? unfilteredProducts.filter((p) =>
            p.productName.toLowerCase().includes(searchValue.toLowerCase())
          )
        : unfilteredProducts;

      // If no results found and there was a search term, show all products
      const finalResult =
        searchValue.trim() && filteredItem.length === 0
          ? unfilteredProducts
          : filteredItem;

      dispatch({
        type: "SET_SEARCH_ITEM",
        payload: finalResult,
      });
    }, 500);

    return () => clearTimeout(debounce);
  }, [searchValue, unfilteredProducts]);
  // to find length
  const cartLength = cart.length;

  // to find subTotal
  const subtotal = useMemo(() => {
    return cart.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);
  }, [cart]);

  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex flex-1">
          {/* mobile menu */}
          <div className="flex">
            <div className="drawer min-[560px]:hidden">
              <input id="my-drawer" type="checkbox" className="drawer-toggle" />
              <div className="drawer-content">
                {/* Page content here */}
                <label
                  htmlFor="my-drawer"
                  className="btn btn-square drawer-button"
                >
                  <IoMenu />
                </label>
              </div>

              <div className="drawer-side">
                <label
                  htmlFor="my-drawer"
                  aria-label="close sidebar"
                  className="drawer-overlay"
                ></label>

                <div className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
                  {/* Header with title and close button */}
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Filter Items</h2>
                    <label
                      htmlFor="my-drawer"
                      className="btn btn-circle btn-ghost"
                    >
                      <IoClose size={24} />
                    </label>
                  </div>

                  {/* Divider for visual separation */}
                  <div className="divider"></div>

                  {/* FilterBar component */}
                  <div className="overflow-y-auto">
                    <FilterBar />
                  </div>
                </div>
              </div>
            </div>

            <Link to={"/"} className="btn btn-ghost text-xl">
              fakeStore
            </Link>
          </div>
        </div>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search"
          aria-label="Search products"
          className="input input-bordered w-24 md:w-auto"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />

        <div className="flex-none">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <div className="indicator">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />{" "}
                </svg>
                <span className="badge badge-sm indicator-item">
                  {cartLength}
                </span>
              </div>
            </div>
            <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow"
            >
              <div className="card-body">
                <span className="text-lg font-bold">{cartLength} Items</span>
                <span className="text-info">Subtotal: {subtotal} Rs</span>
                <div className="card-actions">
                  <button
                    className="btn btn-primary btn-block"
                    onClick={() => {
                      navigate("/cart");
                    }}
                  >
                    View cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
