export const cartReducer = (state, action) => {
  if (action.type === "SET_STATE") {
    state = action.payload;
    return state;
  }

  if (action.type === "SET_SEARCH_ITEM") {
    state = {
      ...state,
      products: action.payload,
    };
    return state;
  }

  if (action.type === "SET_FILTER_PRODUCTS") {
    state = {
      ...state,
      products: action.payload,
    };
    return state;
  }
  
  if (action.type === "Add_To_Cart") {
    state = {
      ...state,
      cart: [
        ...state.cart,
        {
          ...action.payload,
          quantity: 1,
        },
      ],
    };
    return state;
  }
  if (action.type === "Remove_From_Cart") {
    state = {
      ...state,
      cart: state.cart.filter((product) => product.id !== action.payload.id),
    };
    return state;
  }
  if (action.type === "INCREMENT_PRODUCT_QUANTITY") {
    state = {
      ...state,
      cart: state.cart.map((product) =>
        product.id === action.payload.id
          ? { ...product, quantity: product.quantity + 1 }
          : product
      ),
    };
    return state;
  }
  if (action.type === "DECREMENT_PRODUCT_QUANTITY") {
    state = {
      ...state,
      cart: state.cart.map((product) =>
        product.id === action.payload.id && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product
      ),
    };
    return state;
  }
};
