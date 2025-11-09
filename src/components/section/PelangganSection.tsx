import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { setPhoneNumber } from "../../redux/slice/pelangganSlice";

const PelangganSection = () => {

    const dispatch = useDispatch<AppDispatch>();
    const { phoneNumber } = useSelector(
        (state: RootState) => state.pelanggan
    );

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        dispatch(setPhoneNumber(value));
    }

    return (
        <div className="flex flex-col bg-[#1f1f25] text-white px-4 py-4 rounded-lg outline outline-white gap-4">
            <p className="font-bold text-xl">
                Informasi Pelanggan
            </p>

            <div className="flex flex-col gap-2">
                <p className="font-semibold text-[16px]">
                    Masukkan Nomor Handphone
                </p>
                <input
                    id="phone"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    type="tel" className="bg-white w-full px-2 py-2 rounded-2xl text-black" placeholder="08xxxxxxxxxx" />
            </div>
        </div>
    )
}

export default PelangganSection