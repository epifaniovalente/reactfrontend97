import { useState } from "react"

export default function Exercicio02() {

    const [darkMode, setDarkMode] = useState(false)

    return (
        <section className={`${darkMode ? 'bg-slate-900/60' : ''} min-h-screen transition-colors duration-500`}>
            <button type="button"
                onClick={() => { setDarkMode(!darkMode) }}
                className="fixed bottom-10 right-10 p-4 bg-blue-600 rounded-full text-white shadow-2xl z-50">
                {darkMode ? '☀️ Modo Claro' : '🌙 Modo Escuro'}
            </button>

            <div className="bg-white/30 dark:bg-slate-900/30 backdrop-blur-md border border-white/20 rounded-3xl p-6 shadow-xl">
                <h2 className="text-xl font-bold">
                    Card Moderno
                </h2>
            </div>
        </section>
    )
}