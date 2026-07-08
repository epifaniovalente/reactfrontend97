import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Aula_04 from "./Aula_04";
import Aula_05 from "./Aula_05";
import Index from './Index';

export default function Aula_06() {
    return (
        <section>
            <BrowserRouter>
                <nav className="bg-white shadow-sm p-4 flex gap-6 justify-center">
                    <Link to="/" className="text-blue-600 font-bold hover:underline">
                    Inicio
                    </Link>
                    <Link to="/perfil" className="text-blue-600 font-bold hover:underline">
                        Meu GitHub
                    </Link>
                    <Link to="/login" className="text-blue-600 font-bold hover:underline">
                        Login
                    </Link>
                </nav>

                {/* ONDE as PAGINAS são TROCADAS */}
                <div className="p-8">
                    <Routes>
                        <Route path="/" element={<Aula_04/>}/>
                        <Route path="/perfil" element={<Aula_05/>}/>
                        <Route path="/login" element={<Index/>}/>
                    </Routes>
                </div>
            </BrowserRouter>
        </section>
    )
}