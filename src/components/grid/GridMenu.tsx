import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { fetchPackages, setSelectedPackage } from "../../redux/slice/packageSlice";

const GridMenu = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { packages, selectedPackage } = useSelector(
        (state: RootState) => state.package
    );

    useEffect(() => {
        dispatch(fetchPackages());
    }, [dispatch]);


    return (
        <div className="grid grid-cols-3 gap-4">
            {packages.map((paket) => {
                return (
                    <button
                        key={paket.id}
                        className={`flex flex-col p-2 rounded-md bg-[#32323e] cursor-pointer ${selectedPackage?.id === paket?.id ? "border border-blue-500" : ""}`}
                        onClick={() => dispatch(setSelectedPackage(paket))}
                    >
                        {selectedPackage?.id === paket?.id && (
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
                        <p className="font-semibold">
                            {paket.data}
                        </p>
                        <p className="font-light">
                            Rp {paket.price}
                        </p>
                    </button>
                )
            })}
        </div>
    )
}

export default GridMenu