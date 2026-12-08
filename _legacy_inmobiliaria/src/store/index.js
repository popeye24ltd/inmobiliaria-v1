import { configureStore } from "@reduxjs/toolkit";
import propertyReducer from "./propertySlice";
import tourReducer from "./tourSlice";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    properties: propertyReducer,
    tour360: tourReducer,
    auth: authReducer
  }
});

export default store;
