import GridMenu from "../grid/GridMenu"

const PaketDataSection = () => {
    return (
        <div className="flex flex-col bg-[#1f1f25] text-white px-4 py-4 rounded-lg outline outline-white gap-4">
            <p className="font-bold text-xl">
                Pilih Paket Data
            </p>
            <GridMenu />
        </div>
    )
}

export default PaketDataSection