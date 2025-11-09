import GridVirtualAccount from "../grid/GridVirtualAccount"

const PembayaranSection = () => {
    return (
        <div className="flex flex-col text-white px-4 py-4 rounded-lg outline outline-white gap-4">
            <p className="font-bold text-xl">
                Pilih Pembayaran
            </p>
            <GridVirtualAccount />
        </div>
    )
}

export default PembayaranSection  