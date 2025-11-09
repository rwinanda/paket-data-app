// src/store/paymentSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { GetPaymentService } from "../../services/paymentService";

export interface VirtualAccount {
    id: string;
    bank: string;
    adminFee: number;
}

interface PaymentState {
    paymentMethods: VirtualAccount[];
    selectedPayment: VirtualAccount | null;
    loading: boolean;
    error: string | null;
}

const initialState: PaymentState = {
    paymentMethods: [],
    selectedPayment: null,
    loading: false,
    error: null,
};

// Async thunk to fetch payment methods
export const fetchPaymentMethods = createAsyncThunk(
    "payment/fetchMethods",
    async () => {
        const response = await GetPaymentService();
        return response as VirtualAccount[];
    }
);

const paymentSlice = createSlice({
    name: "payment",
    initialState,
    reducers: {
        setSelectedPayment: (state, action: PayloadAction<VirtualAccount>) => {
            state.selectedPayment = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPaymentMethods.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchPaymentMethods.fulfilled, (state, action) => {
                state.loading = false;
                state.paymentMethods = action.payload;
            })
            .addCase(fetchPaymentMethods.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to load payment methods";
            });
    },
});

export const { setSelectedPayment } = paymentSlice.actions;
export default paymentSlice.reducer;
