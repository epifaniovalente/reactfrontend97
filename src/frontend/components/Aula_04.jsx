import { Navbar } from "./layouts/Navbar";
import  Exercicio01  from "./common/Exercicio01";
import { tecnologias } from './../data/tecnologias';
import { useState } from "react";

function Aula_04() {

    const [techs, setTechs] = useState([
        { id: 1, nome: "Javascript" },
        { id: 2, nome: "Python" }
    ]);

    const [novaTechNome, setNovaTechNome] = useState('');

    function handleAddTech() {
        if (novaTechNome == '') return;

        const NovaEntrada = {
            id: Math.random(),
            nome: novaTechNome
        }

        setTechs([...techs, NovaEntrada])

        setNovaTechNome('')
    }

    return (
        <section>
            <Navbar titulo={"Aula 04 - Listas Dinâmicas"} />

            <div className="p-6 bg-white shadow-xl rounded-2xl max-w-md m-auto mt-4 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                    Minha trilha tecnologica
                </h3>
                <ul className="space-y-3">

                    {tecnologias.map((tech) => (
                        <li key={tech.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border-l-4 border-blue-500 hover:bg-slate-100 transition">
                            <span className="font-medium text-slate-700">{tech.nome}</span>
                            <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-600 rounded-full">
                                {tech.nivel}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="p-6 bg-white shadow-xl rounded-2xl max-w-md m-auto mt-4 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                    Execicio trilha tecnologica
                </h3>
                <div className="flex gap-2 mb-6">
                    <input type="text" id="tech"
                        value={novaTechNome}
                        onChange={(e) => setNovaTechNome(e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />

                    <button type="button"
                        onClick={handleAddTech}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                        Adicionar
                    </button>
                </div>
                <ul className="space-y-3">

                    {techs.map((tech) => (
                        <li key={tech.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border-l-4 border-blue-500 hover:bg-slate-100 transition">
                            <span className="font-medium text-slate-700">{tech.nome}</span>
                            <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-600 rounded-full">
                                {tech.nivel}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

<Exercicio01/>
        </section>
    )
}

export default Aula_04