import { FaGraduationCap } from "react-icons/fa";

export default function Header({ titulo, icone }) {
    return (
        <header className="text-center">
            <span className="bg-blue-600 text-white p-2 rounded-lg shadow-md flex items-center justify-center w-16 h-14 text-3xl m-auto">
                {icone}
            </span>
            <h1 className="text-2xl text-slate-800 font-bold">
                {titulo}
            </h1>

        </header>
    )
}