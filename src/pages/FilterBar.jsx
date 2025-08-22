import Rating from "../components/Rating";
import React, { useState, useEffect } from "react";
import { UserCart } from "../context/UseCartContext";
const FilterBar = () => {
  const intialFilters = {
    ratings: 1,
    price: 5000,
    sortOrder: false,
    includeOutOfStock: true,
    fastDelivery: false,
  };

  const {
    state: { unfilteredProducts },
    dispatch,
  } = UserCart();

  const [filter, setFilter] = useState(intialFilters);

  const handleInputChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFilter((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleClearFilter = () => {
    setFilter(intialFilters);
  };

  useEffect(() => {
    let filterItems = unfilteredProducts.filter((product) => {
      let priceCondition = product.price <= filter.price;
      let ratingCondition = product.ratings >= filter.ratings;
      let stockCondition = filter.includeOutOfStock ? product : product.inStock;
      let deliveryCondition = filter.fastDelivery
        ? product.fastDelivery
        : product;
      return (
        stockCondition && deliveryCondition && priceCondition && ratingCondition
      );
    });

    filterItems = filter.sortOrder
      ? filterItems.sort((pa, pb) => {
          return filter.sortOrder === "Ascending"
            ? pa.productName.localeCompare(pb.productName)
            : pb.productName.localeCompare(pa.productName);
        })
      : filterItems;

    dispatch({
      type: "SET_FILTER_PRODUCTS",
      payload: filterItems,
    });
  }, [filter]);

  return (
    <div className="w-full h-full p-4  shadow-md border-r-1 border-gray-500 ">
      {/* Radio button */}
      <div className="flex flex-col gap-4 w-full">
        <div className="flex justify-between items-center">
          <label
            htmlFor="Ascending"
            className="text-xl font-semibold text-white "
          >
            Ascending
          </label>
          <input
            type="radio"
            name="sortOrder"
            id="Ascending"
            className="radio radio-info"
            onChange={handleInputChange}
            value={"Ascending"}
          />
        </div>
        <div className="flex justify-between items-center">
          <label
            htmlFor="Descending"
            className="text-xl font-semibold text-white"
          >
            Descending
          </label>
          <input
            type="radio"
            name="sortOrder"
            id="Descending"
            className="radio radio-info"
            onChange={handleInputChange}
            value={"Descending"}
          />
        </div>
      </div>

      {/* divider */}
      <div className="divider"></div>

      {/* check boxes */}
      <div className="flex items-center justify-between my-4">
        <p className="text-xl">Include Out of Stock</p>
        <input
          type="checkbox"
          checked={filter.includeOutOfStock}
          name="includeOutOfStock"
          className="checkbox checkbox-info"
          onChange={handleInputChange}
        />
      </div>
      <div className="flex items-center justify-between my-4">
        <p className="text-xl">Fast Delivery Only</p>
        <input
          type="checkbox"
          className="checkbox checkbox-info"
          checked={filter.fastDelivery}
          name="fastDelivery"
          onChange={handleInputChange}
        />
      </div>

      {/* rating */}
      <div className="mt-5">
        <Rating
          defaultRating={filter.ratings}
          isEditable={true}
          onRatingChange={(ratings) => {
            setFilter((prev) => ({ ...prev, ratings }));
          }}
        />
      </div>

      {/* price */}
      <div className="my-8">
        <p className="text-xl py-6">
          Price : <strong>{filter.price}</strong> Rs
        </p>
        <input
          type="range"
          min={0}
          max={5000}
          name="price"
          value={filter.price}
          className="range range-info"
          onChange={handleInputChange}
        />
      </div>

      {/* Button */}
      <div className="w-full">
        <button
          className="btn btn-soft w-full text-xl tracking-wider"
          onClick={handleClearFilter}
        >
          Clear Filter
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
