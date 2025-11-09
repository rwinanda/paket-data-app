import ButtonPrimary from "../../components/button/ButtonPrimary"
import PaketDataSection from "../../components/section/PaketDataSection"
import PelangganSection from "../../components/section/PelangganSection"
import PembayaranSection from "../../components/section/PembayaranSection"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../../redux/store"
import { selectTotalAmount } from "../../redux/store/selectorTotalAmount"
import { setPaymentDataConfirm, setShowPaymentDialog } from "../../redux/slice/paymentConfirmSlice"
import DetailPesananModal from "../../components/modal/DetailPesananModal"

const OrderMenuPages = () => {
    const dispatch = useDispatch<AppDispatch>();

    const { selectedPayment, selectedPackage, phoneNumber } = useSelector(
        (state: RootState) => ({
            selectedPayment: state.payment.selectedPayment,
            selectedPackage: state.package.selectedPackage,
            phoneNumber: state.pelanggan.phoneNumber
        })
    );

    const totalAmount = useSelector(selectTotalAmount);

    const handleConfirmPayment = async () => {
        if (!selectedPackage?.id || !selectedPackage.id || !phoneNumber) return;

        const vaNumber = `1234567890${Math.floor(Math.random() * 10000)}`;

        dispatch(setPaymentDataConfirm({
            vaNumber,
            paymentMethod: selectedPayment,
            package: selectedPackage,
            phoneNumber,
            totalAmount,
        }));

        dispatch(setShowPaymentDialog(true));
    }
    return (
        <div className="flex flex-col w-full min-h-screen bg-[#272730] gap-4 p-4">
            <h1 className="text-3xl font-semibold mb-8 text-white dark:text-zinc-50">
                Mobile Data Package
            </h1>

            <PelangganSection />
            <PaketDataSection />
            <PembayaranSection />
            <ButtonPrimary onClick={handleConfirmPayment} />
            <DetailPesananModal />
        </div>
    )
}

export default OrderMenuPages