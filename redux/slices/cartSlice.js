import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [
    {
"id": 1,
"title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
"price": 109.95,
"image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
"quantity": 1,
},
{
"id": 2,
"title": "Mens Casual Premium Slim Fit T-Shirts ",
"price": 22.3,
"image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
"quantity": 2,
},
  ],
  reducers : {
    addtoCart: (state, action) => {
  },
  removefromCart: (state, action) => {
  },
  incrementQuantity: (state, action) => {
      const item = state.find(item => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
  decrementQuantity: (state, action) => {
  }
},
});
export const { addtoCart, removefromCart, incrementQuantity, decrementQuantity } = cartSlice.actions;
export default cartSlice.reducer;