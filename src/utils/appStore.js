import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const appStore = configureStore({
    // each slice has its own reducer
    reducer: {
        cart : cartReducer,
    }
});

export default appStore;