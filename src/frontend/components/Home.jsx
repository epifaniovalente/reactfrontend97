import { useState } from "react";
import { FaDesktop, FaGraduationCap } from "react-icons/fa";

const [classe, setClasse] = useState("");
const [curso, setCurso] = useState("");

const classeSelect =[
    "10ª Classe: {}",
    "11ª Classe: {}",
    "12ª Classe: {}"
]


function Home() {
    return (
        <section className="text-slate-600">

            <form method="get">
                <div>
                    <label htmlFor="curso" className="flex items-center gap-2 font-bold text-sm">
                        <FaDesktop className="text-blue-500" />
                        Curso
                    </label>
                    <select name="curso" id="curso">
                        <option value="" disabled>Selecione o curso</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="classe" className="flex items-center gap-2 font-bold text-sm">
                        <FaGraduationCap className="text-green-500 inline" />
                        Classe
                    </label>
                    <select name="classe" id="classe">
                        <option value="" disabled>Selecione a classe</option>
                    </select>
                </div>
            </form>
        </section>
    )
}

export default Home;