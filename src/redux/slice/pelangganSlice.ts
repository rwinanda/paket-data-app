// src/store/pelangganSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface PelangganState {
    phoneNumber: string;
}

const initialState: PelangganState = {
    phoneNumber: "",
};

const pelangganSlice = createSlice({
    name: "pelanggan",
    initialState,
    reducers: {
        setPhoneNumber: (state, action: PayloadAction<string>) => {
            state.phoneNumber = action.payload;
        },
    },
});

export const { setPhoneNumber } = pelangganSlice.actions;
export default pelangganSlice.reducer;
