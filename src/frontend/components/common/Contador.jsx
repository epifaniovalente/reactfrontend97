import { useState } from "react"


function Contador() {
    const [valor, setValor] = useState(0);

    return (
        <section className="flex flex-col items-center gap-4 p-6 bg-white rounded-2xl shadow-md w-64 border border-gray-100">
            <h3 className="text-gray-500 font-medium uppercase text-sm">
                Contadores
            </h3>
            <span className="text-6xl font-bold text-slate-800">
                {valor}
            </span>

            <div>
                <button type="button" onClick={() => setValor(valor - 1)} className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-200 transition">
                    -1
                </button>
                {/* ----------- */}
                <button type="button" onClick={() => setValor(0)} className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg font-bold hover:bg-gray-200 transition">
                    zerar
                </button>
                {/* ----------- */}
                <button type="button" onClick={() => setValor(valor + 1)} className="bg-green-100 text-green-600 px-4 py-2 rounded-lg font-bold hover:bg-green-200 transition">
                    +1
                </button>

                {valor >= 1 ? "Crescendo a contagem" : "Inicie a contagem."}
                <br />
                {valor == 0 ? "Contagem está Zerada!" : ""}
            </div>
        </section>
    )
}

export default Contador