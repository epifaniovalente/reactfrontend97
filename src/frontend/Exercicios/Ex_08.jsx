import { useState } from "react"

export const NovaPublicacao = () => {
    const [restante, setRestante] = useState(100);
    const [digitado, setDigitado] = useState("")

    const digitando =(event)=>{
        const texto = event.target.value;
        setDigitado(texto)
        setRestante((caracteres) => caracteres -1)

        
    }



    return (
        <section>
            <textarea
                name=""
                id=""
                value={digitado}
                onChange={digitando}
                cols={4}
                // maxLength={restante === 0 && restante }
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
            </textarea>
            <span className={`mt-1 text-xs ${restante < 20 ?'text-red-500':'text-slate-400'}`}>
                {digitado.length} Caracteres digitados, restam: {restante}.
            </span>
        </section>
    )
}

export default function Ex_08() {
    return (
        <section className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 max-w-lg w-full">
            <h2 className="text-lg text-slate-700 font-bold mb-3">
                Exercicio 08 - Caracteres restantes
            </h2>
            <NovaPublicacao />
        </section>
    )
}