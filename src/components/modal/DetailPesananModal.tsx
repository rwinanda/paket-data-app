import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { setShowPaymentDialog } from "../../redux/slice/paymentConfirmSlice";
import { useNavigate } from "react-router-dom";
import { processPayment } from "../../redux/slice/paymentProcessSlice";

const DetailPesananModal = () => {
    const navigate = useNavigate()

    const dispatch = useDispatch<AppDispatch>();
    const { paymentDataConfirm, showPaymentDialog, isProcessingPayment } = useSelector(
        (state: RootState) => ({
            paymentDataConfirm: state.paymentConfirm.paymentDataConfirm,
            showPaymentDialog: state.paymentConfirm.showPaymentDialog,
            isProcessingPayment: state.paymentProcess.isProcessingPayment
        })
    );

    const closeModal = () => {
        dispatch(setShowPaymentDialog(false))
    }


    const handleProcessPayment = () => {
        dispatch(processPayment({ navigate }));
    }

    return (
        <div
            className={`fixed inset-0 bg-black bg-opacity-50 flex z-50 p-4 justify-center items-center transition-colors ${showPaymentDialog ? "visible bg-black/40" : "invisible"}`}
            onClick={closeModal}
        >
            {/* Modal */}
            <div
                className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto"
                onClick={(e) => {
                    e.stopPropagation()
                }}
            >
                <h2 className="text-2xl font-bold mb-4 text-black dark:text-zinc-50">
                    Payment Details
                </h2>
                <div className="space-y-4 mb-6">
                    <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Phone Number</p>
                        <p className="text-lg font-semibold text-black dark:text-zinc-50">
                            {paymentDataConfirm?.phoneNumber}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Package</p>
                        <p className="text-lg font-semibold text-black dark:text-zinc-50">
                            {paymentDataConfirm?.package?.data}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Harga</p>
                        <p className="text-lg font-semibold text-black dark:text-zinc-50">
                            Rp {paymentDataConfirm?.totalAmount}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Payment Method</p>
                        <p className="text-lg font-semibold text-black dark:text-zinc-50">
                            {paymentDataConfirm?.paymentMethod?.bank}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Virtual Account Number</p>
                        <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                            <p className="text-xl font-mono font-bold text-black dark:text-zinc-50 text-center">
                                {paymentDataConfirm?.vaNumber}
                            </p>
                        </div>
                    </div>
                </div>


                <div className="flex gap-4">
                    <button
                        onClick={closeModal}
                        disabled={isProcessingPayment}
                        className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleProcessPayment}
                        disabled={isProcessingPayment}
                        className="flex-1 py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isProcessingPayment ? "Processing..." : "Pay Now"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DetailPesananModal