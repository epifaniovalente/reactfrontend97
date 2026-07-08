import { useEffect, useState } from "react"
import { FaEdgeLegacy, FaNetworkWired } from "react-icons/fa";

const DisplayStatus = ({ dataVerificacao }) => {
    const [mostrarFlash, setMostrarFlash] = useState(false);

    useEffect(() => {
        if (!dataVerificacao) return;

        setMostrarFlash(true)

        const temporizador = setTimeout(() => {
            setMostrarFlash(false)
        }, 3000)

        return (() => {
            clearTimeout(temporizador);
        })
    }, [dataVerificacao])

    return (
        <section className="bg-slate-800 text-white p-6 rounded-xl border border-slate-700 w-full max-w-sm mt-6 transition-all duration-500 ease-in-out">
            <div className="flex justify-between items-center mb-2">
                <span className="text-slate-400 text-sm font-mono tracking-widest uppercase">
                    Nó Principal
                </span>
                <span className="flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
            </div>

            <p className="text-2xl font-black mb-1">Status: Operacional</p>
            <p className="text-slate-300 text-sm">
                Último Ping: {dataVerificacao ? dataVerificacao : "Sem dados"}
            </p>
            {
                mostrarFlash && (
                    <div className="h-6 mt-3 transition-all">
                        <span className="bg-yellow-500 text-yellow-900 text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                            <FaNetworkWired/>Rede sincronizada
                        </span>
                    </div>
                )
            }
        </section>
    )
}

export default DisplayStatus