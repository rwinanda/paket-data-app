import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../redux/slice/authSlice";

interface PaymentResult {
    phone: string;
    packageId: string;
    packageName: string;
    packagePrice: number;
    methodId: string;
    methodName: string;
    adminFee: number;
    totalAmount: number;
    vaNumber: string;
}

const ResultPages = () => {
    const [transactionId, setTransactionId] = useState("")
    const location = useLocation();
    const [paymentData, setPaymentData] = useState<PaymentResult | null>(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const params = new URLSearchParams(location.search);

        const parsedData: PaymentResult = {
            phone: params.get("phone") || "",
            packageId: params.get("packageId") || "",
            packageName: params.get("packageName") || "",
            packagePrice: Number(params.get("packagePrice")) || 0,
            methodId: params.get("methodId") || "",
            methodName: params.get("methodName") || "",
            adminFee: Number(params.get("adminFee")) || 0,
            totalAmount: Number(params.get("totalAmount")) || 0,
            vaNumber: params.get("vaNumber") || "",
        };

        setPaymentData(parsedData);
    }, [location.search]);

    useEffect(() => {
        // Generate transaction ID once when component mounts
        setTransactionId(`${paymentData?.packageId}-${paymentData?.methodId}-${Date.now()}`);
    }, [paymentData]);

    if (!paymentData) {
        return (
            <div className="flex flex-col justify-center items-center h-screen bg-[#1f1f25] text-white">
                <p className="text-xl font-semibold mb-4">Loading Payment Result...</p>
            </div>
        );
    }

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4 sm:p-8">
            <main className="flex min-h-screen w-full max-w-2xl flex-col items-center justify-center py-16 px-4 bg-white dark:bg-black sm:px-8">
                <div className="w-full max-w-lg">
                    {/* Success Icon */}
                    <div className="flex justify-center mb-6">
                        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                            <svg
                                className="w-12 h-12 text-green-500 dark:text-green-400"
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

                    <h1 className="text-3xl font-bold text-center mb-2 text-black dark:text-zinc-50">
                        Payment Successful
                    </h1>
                    <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
                        Your mobile data package has been purchased successfully
                    </p>

                    {/* Payment Details Card */}
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold mb-4 text-black dark:text-zinc-50">
                            Transaction Details
                        </h2>

                        <div className="space-y-4">
                            {/* Phone Number */}
                            <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
                                <span className="text-gray-600 dark:text-gray-400">Phone Number</span>
                                <span className="font-semibold text-black dark:text-zinc-50">{paymentData.phone}</span>
                            </div>

                            {/* Package Information */}
                            <div className="pb-3 border-b border-gray-200 dark:border-gray-700">
                                <span className="text-gray-600 dark:text-gray-400 block mb-2">Package</span>
                                <div className="space-y-1">
                                    <p className="font-semibold text-black dark:text-zinc-50">{paymentData.packageName}</p>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
                                <span className="text-gray-600 dark:text-gray-400">Payment Method</span>
                                <span className="font-semibold text-black dark:text-zinc-50">{paymentData.methodName}</span>
                            </div>

                            {/* Payment Breakdown */}
                            <div className="bg-white dark:bg-gray-700 p-4 rounded-lg space-y-2 mb-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Package Price</span>
                                    <span className="text-black dark:text-zinc-50 font-medium">
                                        {paymentData.packagePrice}
                                    </span>
                                </div>
                                {(paymentData.adminFee) > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600 dark:text-gray-400">Admin Fee</span>
                                        <span className="text-black dark:text-zinc-50 font-medium">
                                            {(paymentData.adminFee)}
                                        </span>
                                    </div>
                                )}
                                <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-300 dark:border-gray-600">
                                    <span className="text-black dark:text-zinc-50">Total Amount</span>
                                    <span className="text-blue-600 dark:text-blue-400">
                                        {paymentData.totalAmount}
                                    </span>
                                </div>
                            </div>

                            {/* VA Number */}
                            {paymentData.vaNumber && (
                                <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
                                    <span className="text-gray-600 dark:text-gray-400">VA Number</span>
                                    <span className="font-mono font-semibold text-black dark:text-zinc-50 text-sm">
                                        {paymentData.vaNumber}
                                    </span>
                                </div>
                            )}

                            {/* Transaction ID */}
                            <div className="flex justify-between items-center pt-2">
                                <span className="text-gray-600 dark:text-gray-400">Transaction ID</span>
                                <span className="font-mono text-sm font-semibold text-black dark:text-zinc-50">
                                    {transactionId}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                        <button
                            onClick={() => window.location.href = "/"}
                            className="flex-1 py-3 px-6 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
                        >
                            Buy Another Package
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex-1 py-3 px-6 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default ResultPages