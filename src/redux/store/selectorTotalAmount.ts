import type { RootState } from "../store";

export const selectTotalAmount = (state: RootState) => {
    const selectedPackage = state.package.selectedPackage;
    const selectedPayment = state.payment.selectedPayment;

    if (!selectedPackage || !selectedPayment) return 0;
    return selectedPackage.price + selectedPayment.adminFee;
};
