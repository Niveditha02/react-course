import {createSlice} from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
    },
    reducers:{
        addItem : (state, action)=>{
            // mutating or modifying the state here
            state.items.push(action.payload);
        },
        removeItem : (state)=>{
            state.items.pop();
        },
        clearCart : (state)=>{
            state.items.length = 0;
        }
    },
});


// you need to export action and reducer
// why we are doing seperate export for action and reducer bcoz 
// createSlice will be shared as big object {actions: {actions:{},reducer:{}}} 
// to get data explicitly we will be doing this export explicitly
export const {addItem,removeItem,clearCart} = cartSlice.actions;
export default cartSlice.reducer;


// we will create slice and will have configuration for the slice and
// name of the slice is and then will initialstate which is items, items are the items
// in the cart and then we will have reducer, reducer is object, this object has different action
// for each reducer function takes state and action to update the state in appstore