import { useEffect } from "react";
import { useState } from "react"
import PainelVagas from "./layouts/PainelVagas";

export const DetetorDeEcra = () => {
    const [largura, setLargura] = useState(window.innerWidth);

    useEffect(() => {
        const atualizarLargura = () => setLargura(window.innerWidth);
        window.addEventListener('resize', atualizarLargura);

        return () => {
            window.removeEventListener('resize', atualizarLargura);
        }

    }, [])


    return (
        <div className="p-4 bg-white border rounded-lg shadow-sm">
            <h3 className="font-bold text-slate-800">
                Largura actual
            </h3>
            <p className="text-3xl text-blue-600">
                {largura}
            </p>

            <PainelVagas/>
        </div>
    )
}

export default function Aula_12() {
    return (
        <section>
            <h2 className="text-lg font-semibold text-cyan-700 uppercase">
                Aula 12 - Capitulo 6 & 7
            </h2>
            <DetetorDeEcra />
        </section>
    )
}