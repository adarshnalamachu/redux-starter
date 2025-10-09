import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    quantity : 1
  },
  {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts ",
    price: 22.3,
    image:
      "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    quantity : 1
  },
];
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers : {
    addtoCart:(state,action) =>{
        console.log('adarsh',action.payload)
        const item= action.payload
        const existing= state.find((it) => it.id === item.id )
        
        if (existing) {
            existing.quantity+=1
        }
        else {
            state.push(item.id, item.price, item.title, item.image)
        }
        //console.log('adarsh state',state)

    },
    // decrementtoCart:(state,action) =>{
    //     state.quantity -=1
    // }
  }
  
});

export const {addtoCart} = cartSlice.actions

export default cartSlice.reducer
