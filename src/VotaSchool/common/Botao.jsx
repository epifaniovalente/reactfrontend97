export default function Botao({ type, text, variant, onClick, disabled }) {

    const styles={
        primary: 'cursor-pointer bg-blue-500 text-white',
        secondary:'cursor-pointer bg-green-500 text-white',
        danger: 'cursor-not-allowed bg-gray-200 text-gray-400'
    }

    return(
        <button type={type} disabled={disabled} className={`w-full mt-6 rounded-xl font-medium text-lg  flex items-center justify-center gap-1.5 p-2 transition-all ease-in-out duration-300 active:scale-90 ${styles[variant]}`}>
            {text}
        </button>
    )
}