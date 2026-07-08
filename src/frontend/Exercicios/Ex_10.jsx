import { useEffect, useState } from "react"

export default function Ex_10() {
    const [segundos, setSegundos] = useState(0)

    useEffect(() => {

        const temporizador = setInterval(() => {
            setSegundos((segundo) => segundo + 1)
        }, 1000);

        return (() => {
            clearInterval(temporizador)
        })
    }, [segundos])

    return (
        <section className="m-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4">
                Ex 10 - useEffect
            </h2>
            <h2 className="text-lg font-bold text-slate-800 mb-1">
                Segundos: {segundos}
            </h2>

        </section>
    )
}