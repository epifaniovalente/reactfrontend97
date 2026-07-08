import { useState } from "react"

const BotaoVerificar = ({ statusAtualizado }) => {

    const [aCarregar, setACarregar] = useState(false);

    const executarPing = () => {
        setACarregar(true)

        setTimeout(() => {
            const dataAtual = new Date().toLocaleTimeString();
            statusAtualizado(dataAtual)
            setACarregar(false);
        }, 1000)
    }

    return (
        <button type="button"
            disabled={aCarregar}
            onClick={executarPing}
            className="px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 w-full shadow-sm bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 ease-in-out"
        >
            {
                aCarregar ? 'A estabelecer conexão...' : 'Verificar servidor.'
            }

        </button>
    )
}

export default BotaoVerificar