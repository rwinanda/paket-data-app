
interface ButtonPrimaryProps {
    onClick: () => void
}

const ButtonPrimary = ({onClick}: ButtonPrimaryProps) => {
    return (
        <button
            onClick={onClick}
            className="flex w-full bg-[#0079bc] hover:bg-[#05679c] p-4 text-gray-50 font-bold text-xl rounded-xl"
        >
            Konfirmasi Pembelian
        </button>
    )
}

export default ButtonPrimary