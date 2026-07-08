import { useState } from "react"

export const InterruptorLuz = () => {

    const [estaLigado, setEstaLigado] = useState(false);

    const handleLigar = () => {
        setEstaLigado((interruptor) => !interruptor);
    }

    return (

        <button
            type="button"
            onClick={handleLigar}
            className={` ${estaLigado ? 'bg-amber-400' : 'bg-slate-800'} text-slate-500 px-6 font-bold rounded-xl transition-all  active:scale-90 ease-in-out duration-300`}
        >
            Interruptor - {estaLigado ? 'Luz Ligada' : 'Luz Apagada'}
        </button>
    )
}

export default function Ex_07() {
    return (
        <section className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 max-w-lg w-full">
            <h2 className="text-lg text-slate-700 font-bold mb-3">Exercicio 07 - Interruptor de Luz</h2>
            <p></p>
            <InterruptorLuz />
        </section>
    )
}