import { useState } from "react"
import BarraFiltro from "./BarraFiltro";
import TabelaVagas from "./TabelaVagas";

export default function PainelControlo() {
    const [textoPesquisa, setTextoPesquisa] = useState("");

    return(
        <section className="">
            <div className="max-w-full mx-auto bg-white rounded-2xl shadow-md border borde-slate-200 p-4">
            <h1 className="text-xl font-bold text-slate-800 mb-6">
                Emprege Angola - Gestão de Vagas
            </h1>
            <BarraFiltro mudadrFiltro={setTextoPesquisa}/>
            <span className="my-6 border-t border-slate-100"></span>
            <TabelaVagas termoFiltro={textoPesquisa}/>
            </div>

        </section>
    )
}