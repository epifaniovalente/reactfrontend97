import { useState } from "react"

const PesquisaVagas = () => {

    const [termoPesquisa, setTermoPesquisa] = useState("");

    // Manipulador sempre que uma tecla for pressionada
    const handleMudarTexto = (evento) => {
        const textDigitado = evento.target.value;

        setTermoPesquisa(textDigitado);
    }

    const handlePesquisa =()=>{
        alert(`A procurar por vagas em Angola reacionada com "${termoPesquisa}"`);

        setTermoPesquisa("");
    }

    return (
        <section className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 max-w-lg w-full">
            <label className="block text-sm font-bold text-slate-700 mb-2">
                Procurar Oportunidades
                </label> 
                <div className="flex gap-2">
                    <input type="text" 
                    value={termoPesquisa}
                    onChange={handleMudarTexto}
                    placeholder="Ex.: React, PHP, Designer"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <button type="button" 
                    onClick={handlePesquisa}
                    disabled={termoPesquisa.trim() === ''}
                    className="bg-blue-600 disabled:bg-blue-300 text-white px-6 font-bold rounded-xl transition-all hover:bg-blue-700 active:scale-90 ease-in-out duration-300">
                        Procurar
                    </button>
                    </div>
                    <div className="mt-4 text-xs text-slate-400">
                        Comprimento da sua pesquisa: {termoPesquisa.length} caracteres.
                    </div>
        </section>
    )
}

export default PesquisaVagas;