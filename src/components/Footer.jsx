import { FaBarcode, FaHeart, FaRocket } from "react-icons/fa6";

export default function Footer() {
    return (
        <footer className="py-4 px-6 border-t border-gray-100/[0.06]">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-gray-300 font-mono">
                    © {new Date().getFullYear()} — Epifanio Fernando, Todos os commits feitos. 
                    <FaRocket className="text-lg text-green-500 inline-flex"/>
                </span>
                <span className="text-xs text-gray-600/60 font-mono">
                    Desenhado e desenvolvido com <FaHeart className="text-lg text-red-500 inline-flex"/>
                </span>
            </div>
        </footer>
    )
}