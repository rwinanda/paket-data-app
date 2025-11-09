// src/redux/slice/orderSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { VirtualAccount } from "./paymentSlice";
import type { DataPackage } from "./packageSlice";

export interface PaymentDialogData {
    vaNumber?: string;
    qrCode?: string;
    paymentMethod: VirtualAccount | null;
    package: DataPackage | null;
    phoneNumber: string;
    totalAmount: number;
}

interface PaymentConfState {
    paymentDataConfirm: PaymentDialogData | null;
    showPaymentDialog: boolean;
}

const initialState: PaymentConfState = {
    paymentDataConfirm: null,
    showPaymentDialog: false,
};

const paymentConfirmSlice = createSlice({
    name: "paymentConfirm",
    initialState,
    reducers: {
        setPaymentDataConfirm: (state, action: PayloadAction<PaymentDialogData | null>) => {
            state.paymentDataConfirm = action.payload;
        },
        setShowPaymentDialog: (state, action: PayloadAction<boolean>) => {
            state.showPaymentDialog = action.payload;
        },
        resetPaymmentConfirm: (state) => {
            state.paymentDataConfirm = null;
            state.showPaymentDialog = false;
        },
    },
});

export const { setPaymentDataConfirm, setShowPaymentDialog, resetPaymmentConfirm } = paymentConfirmSlice.actions;
export default paymentConfirmSlice.reducer;
