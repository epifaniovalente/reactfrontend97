import { useEffect, useState } from "react"
import BotaoVerificar from "../components/layouts/BotaoVerificar";
import DisplayStatus from "../components/layouts/DisplayStatus";

export default function Ex_09() {

    const [contador, setContador] = useState(0);
    const [dataSistema, setDataSistema] = useState(null)
    

    useEffect(() => {
        document.title = "Cliques " + contador;

    }, [contador])

    return (
        <section className="m-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4">
                Ex 09 - useEffect
            </h2>
            <h2 className="text-lg font-bold text-slate-800 mb-1">
                {contador}
            </h2>
            <button
                type="button"
                onClick={() => setContador((valor) => valor + 1)}
                className="px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 w-full shadow-sm bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 ease-in-out"
            >
                incrementar
            </button>
            <DisplayStatus dataVerificacao={dataSistema} />
            <BotaoVerificar statusAtualizado={setDataSistema} />
        </section>
    )
}