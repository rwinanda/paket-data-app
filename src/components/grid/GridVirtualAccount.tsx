import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { useEffect } from "react";
import { fetchPaymentMethods, setSelectedPayment } from "../../redux/slice/paymentSlice";

const GridVirtualAccount = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { paymentMethods, selectedPayment, selectedPackage } = useSelector(
        (state: RootState) => ({
            paymentMethods: state.payment.paymentMethods,
            selectedPayment: state.payment.selectedPayment,
            selectedPackage: state.package.selectedPackage
        })
    );

    useEffect(() => {
        dispatch(fetchPaymentMethods());
    }, [dispatch]);

    const getTotalAmount = (adminFee: number) => selectedPackage ? selectedPackage.price + adminFee : 0;

    return (
        <div className="grid grid-cols-3 gap-4">
            {paymentMethods.map((method) => {
                const totalAmount = getTotalAmount(method.adminFee);
                return (
                    <button
                        key={method.id}
                        className={`flex flex-col text-black border p-2 rounded-md bg-white cursor-pointer transition ${selectedPayment?.id === method?.id ? "border-blue-500 border-2" : "border-gray-200"}`} onClick={() => {
                            dispatch(setSelectedPayment(method))
                        }}>
                        <p className="font-semibold">
                            {method.bank}
                        </p>
                        <div className="space-y-1 mb-2">
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Package: {selectedPackage?.data}
                            </p>

                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Admin: {method.adminFee}
                            </p>
                        </div>
                        <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                            Total: {totalAmount}
                        </p>
                        {selectedPayment?.id === method?.id  && (
                            <div className="absolute">
                                <div className="w-5 h-5 bg-blue-500 dark:bg-blue-400 rounded-full flex items-center justify-center">
                                    <svg
                                        className="w-3 h-3 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                </div>
                            </div>
                        )}
                    </button>
                )
            })}
        </div>
    )
}

export default GridVirtualAccount