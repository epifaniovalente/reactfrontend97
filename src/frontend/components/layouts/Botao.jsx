export default function Botao({ color, texto }) {
    return (
        <button type="button" className={`${color} text-white px-4 rounded-lg font-medium hover:opacity-80 transition-all`}>
            {texto}
        </button>
    )
}