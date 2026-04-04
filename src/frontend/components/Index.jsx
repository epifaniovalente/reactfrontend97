import { useState } from "react"
import { FaDesktop, FaGraduationCap } from "react-icons/fa"

export default function Index() {

    const dataSchool = {
        "10º Classe": ["Informática", "Eletrônica"],
        "11ª Classe": ["Dev. Software", "Design UI/UX"],
        "12ª Classe": ["Cyber Segurança", "Inteligência Artificial"]
    }

    const [classe, setClasse] = useState("");
    const [curso, setCurso] = useState("");

    const classes = Object.keys(dataSchool)

    return (
        <div>
            <section className="text-slate-600">
                <form method="get">
                    <div>
                        <label
                            htmlFor="classe"
                            className="flex items-center gap-2 font-bold text-sm"
                        >
                            <FaGraduationCap className="text-green-500 inline" />
                            Classe
                        </label>
                        <select name="classe" id="classe"
                            className=""
                            onChange={(e) => {setClasse(e.target.value); setCurso("");}}
                        >
                            <option value="">
                                Selecione a classe
                            </option>
                            {classes.map((classeOpt)=>(
                                <option key={classeOpt} value={classeOpt}>{classeOpt}</option>
                            ))}
                        </select>
                    </div>
                    <p>{classe}</p>
                    <div>
                        <label
                            htmlFor="curso"
                            className="flex items-center gap-2 font-bold text-sm"
                        >
                            <FaDesktop className="text-blue-500" />
                            Curso
                        </label>
                        <select name="curso" id="curso"
                        className={`${!classe ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        disabled={!classe}
                            onChange={(e) => setCurso(e.target.value)}>
                            <option value="">
                                Selecione o curso
                            </option>
                            {classe && dataSchool[classe].map((cursoOpt)=>(
                                <option key={cursoOpt} value={cursoOpt}>
                                    {cursoOpt}
                                </option>
                            ))}
                        </select>

                        {curso && (
                            <p>Voce selecionou: {curso} da {classe}</p>
                        )}
                    </div>

                    <button type={curso ? 'submit':'button'} className={`${curso ? 'cursor-pointer':'cursor-not-allowed'}`}>
                        Entrar
                    </button>
                </form>
            </section>
        </div>
    )
}