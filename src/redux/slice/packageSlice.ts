// src/store/packageSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { GetAllPackageAPI } from "../../services/packageService";

export interface DataPackage {
    id: string;
    data: string;
    price: number;
}

interface PackageState {
    packages: DataPackage[];
    selectedPackage: DataPackage | null;
    loading: boolean;
    error: string | null;
}

const initialState: PackageState = {
    packages: [],
    selectedPackage: null,
    loading: false,
    error: null,
};

// Async thunk to fetch all packages
export const fetchPackages = createAsyncThunk("package/fetchAll", async () => {
    const response = await GetAllPackageAPI();
    return response as DataPackage[];
});

const packageSlice = createSlice({
    name: "package",
    initialState,
    reducers: {
        setSelectedPackage: (state, action: PayloadAction<DataPackage>) => {
            state.selectedPackage = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPackages.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchPackages.fulfilled, (state, action) => {
                state.loading = false;
                state.packages = action.payload;
            })
            .addCase(fetchPackages.rejected, (state, action) => {
                state.loading = false;  
                state.error = action.error.message || "Failed to fetch packages";
            });
    },
});

export const { setSelectedPackage } = packageSlice.actions;
export default packageSlice.reducer;
