// src/redux/slice/paymentProcessSlice.ts
import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import type { PaymentDialogData } from "./paymentConfirmSlice";

interface PaymentProcessState {
    paymentDataConfirm: PaymentDialogData | null;
    showPaymentDialog: boolean;
    isProcessingPayment: boolean;
}

const initialState: PaymentProcessState = {
    paymentDataConfirm: null,
    showPaymentDialog: false,
    isProcessingPayment: false,
};

// Async thunk: handles navigation or later API request
export const processPayment = createAsyncThunk<
    void,
    { navigate: (url: string) => void },
    { state: RootState }
>("paymentProcess/processPayment", async ({ navigate }, { getState }) => {
    const state = getState();
    const { selectedPayment } = state.payment;
    const { selectedPackage } = state.package;
    const { phoneNumber } = state.pelanggan;
    const { paymentDataConfirm } = state.paymentConfirm;

    const totalAmount =
        selectedPackage && selectedPayment
            ? selectedPackage.price + selectedPayment.adminFee
            : 0;

    if (selectedPackage && selectedPayment && paymentDataConfirm) {
        const params = new URLSearchParams({
            phone: phoneNumber,
            packageId: selectedPackage.id,
            packageName: selectedPackage.data,
            packagePrice: selectedPackage.price.toString(),
            methodId: selectedPayment.id,
            methodName: selectedPayment.bank,
            adminFee: selectedPayment.adminFee.toString(),
            totalAmount: totalAmount.toString(),
            vaNumber: paymentDataConfirm.vaNumber || "",
        });

        navigate(`/result?${params.toString()}`);
    }
});

const paymentProcessSlice = createSlice({
    name: "paymentProcess",
    initialState,
    reducers: {
        setPaymentDataConfirm: (state, action: PayloadAction<PaymentDialogData | null>) => {
            state.paymentDataConfirm = action.payload;
        },
        setShowPaymentDialog: (state, action: PayloadAction<boolean>) => {
            state.showPaymentDialog = action.payload;
        },
        setIsProcessingPayment: (state, action: PayloadAction<boolean>) => {
            state.isProcessingPayment = action.payload;
        },
        resetPaymentProcess: (state) => {
            state.paymentDataConfirm = null;
            state.showPaymentDialog = false;
            state.isProcessingPayment = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(processPayment.pending, (state) => {
                state.isProcessingPayment = true;
            })
            .addCase(processPayment.fulfilled, (state) => {
                state.isProcessingPayment = false;
                state.showPaymentDialog = false;
            })
            .addCase(processPayment.rejected, (state) => {
                state.isProcessingPayment = false;
            });
    },
});

export const {
    setPaymentDataConfirm,
    setShowPaymentDialog,
    setIsProcessingPayment,
    resetPaymentProcess,
} = paymentProcessSlice.actions;

export default paymentProcessSlice.reducer;
