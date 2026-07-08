import { useContext } from "react";
import { ThemeContext, ThemeProvider } from "../contexts/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";
import { Dark } from "../hooks/Dark";

export function Modal() {

    const { darkMode, openModal, FecharNodal, AbrirModal } = useContext(ThemeContext)

    const { trocarTema } = Dark()

    const alterTema = () => {
        trocarTema()
        FecharNodal()
    }

    const closeModal = () => {
        FecharNodal()
    }
    const opModal = () => {
        AbrirModal()
    }

    return (

        <section className={`relative ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
            <h2 className="text-lg font-semibold text-fuchsia-600 text-center">
                exercicio 11 - Context-API
            </h2>
            <span className="h-9 w-9 border-t-2 border-sky-600 rounded-full">
            </span>

            <button type="button"
                onClick={opModal}
                className={`h-9 w-9 rounded-full ${darkMode ? 'bg-white' : 'bg-slate-900'} p-2 flex items-center justify-center`}>
                {
                    darkMode ? (<FaSun className="text-amber-300" />) : (<FaMoon />)
                }
            </button>

            {/* Modal Theme */}
            <div className={`fixed inset-0 z-50 ${openModal ? 'flex' : 'hidden'} items-center justify-center backdrop-blur-xs`}>
                <article className="max-w-sm bg-slate-700 p-4 rounded-2xl flex flex-col gap-5">
                    <p className="text-white">
                        Deseja alterar o tema do seu ecrã?
                    </p>
                    <div className="flex gap-2 justify-between">
                        <button type="button"
                            onClick={closeModal}
                            className="w-full bg-red-500 text-white text-center py-1 rounded-lg cursor-pointer hover:opacity-80 transition-opacity ease-in-out">
                            Não, fechar
                        </button>
                        <button type="button"
                            onClick={alterTema}
                            className="w-full bg-blue-500 text-white text-center py-1 rounded-lg cursor-pointer hover:opacity-80 transition-opacity ease-in-out">
                            Sim
                        </button>
                    </div>
                </article>
            </div>

        </section>
    )
}

export default function Ex_11() {
    return (
        <ThemeProvider>
            <Modal />
        </ThemeProvider>
    )
}