// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import packageReducer from "./slice/packageSlice";
import paymentReducer from "./slice/paymentSlice";
import pelangganReducer from "./slice/pelangganSlice";
import paymentConfirmReducer from "./slice/paymentConfirmSlice";
import paymentProcessReducer from "./slice/paymentProcessSlice";
import authReducer from "./slice/authSlice";

export const store = configureStore({
    reducer: {
        package: packageReducer,
        payment: paymentReducer,
        pelanggan: pelangganReducer,
        paymentConfirm: paymentConfirmReducer,
        paymentProcess: paymentProcessReducer,
        auth: authReducer
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
