import React from "react";
import { createContext } from "react";
import { useContext, useState, useReducer, useEffect } from "react";
import { faker } from "@faker-js/faker";
import { cartReducer } from "./cartReducer";

faker.seed(100);
const UseCartContext = createContext();

const UseCartContextProvider = ({ children }) => {
  const products = [...Array(20)].map((product) => ({
    id: faker.string.uuid(),
    productName: faker.commerce.product(),
    productDescription: faker.commerce.productDescription(),
    price: faker.number.int({ min: 500, max: 5000 }),
    inStock: faker.helpers.arrayElement([0, 10, 15, 12, 20]),
    fastDelivery: faker.datatype.boolean(),
    newItem: faker.datatype.boolean(),
    ratings: faker.helpers.arrayElement([1, 2, 3, 4, 5]),
    image: faker.image.urlPicsumPhotos(),
  }));

  // useReducer function
  const [state, dispatch] = useReducer(cartReducer, {
    unfilteredProducts: products,
    products,
    cart: [],
  });

  // Getting data from the local Storage
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("cartContextData"));
    if (!storedData) return;
    dispatch({
      type: "SET_STATE",
      payload: storedData ?? {},
    });
  }, []);

  // Saving to local storage
  useEffect(() => {
    localStorage.setItem("cartContextData", JSON.stringify(state));
  }, [state]);

  return (
    <>
      <UseCartContext.Provider value={{ state, dispatch }}>
        {children}
      </UseCartContext.Provider>
    </>
  );
};

const UserCart = () => {
  return useContext(UseCartContext);
};
export { UseCartContextProvider, UserCart };
