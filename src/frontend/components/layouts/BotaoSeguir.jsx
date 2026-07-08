import { useState } from "react"

const BotaoSeguir = () => {

    const [estaSeguir, setEstaSeguir] = useState(false);
    const [seguidores, setSeguidores] = useState(15928);

    const handleSeguir = () => {
        // invertemos o valor booleano. Se era flase vira true, Se era true vira false. Usando a sintaxe da função callback
        setEstaSeguir((estadoAnterior) => !estadoAnterior);

        // Condiciomanos o total de seguidores baseado no estado actual
        if (estaSeguir === true) {
            setSeguidores((seg) => seg - 1)
        } else {
            setSeguidores((seg) => seg + 1)
        }
    }

    return (
        <section className="p-8 flex flex-col l items-center bg-gray-50 rounded-xl max-w-sm borderborder-gray-200">
            <h2 className="text-xl font-black text-slate-800 mb-2">
                Comunidade EpiCoder
            </h2>
            <p className="text-sm text-gray-500 mb-6 ">
                {seguidores.toLocaleString()} Programadores conectados
            </p>
            <button type="button" onClick={handleSeguir} className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 w-full shadow-sm ${estaSeguir ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' :'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                {estaSeguir ?'A seguir':'Seguir'}
            </button>
        </section>
    )
}

export default BotaoSeguir;