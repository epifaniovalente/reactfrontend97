import { useState } from "react"
import { FaCertificate, FaCheckSquare, FaDesktop, FaGraduationCap, FaRunning, FaUserCheck } from "react-icons/fa"
import Header from "../components/Header"
import { dataSchool } from "../data/dataSchool";
import Botao from "../common/Botao";
import Footer from "../components/Footer";


export default function Index() {

    const [classe, setClasse] = useState("");
    const [curso, setCurso] = useState("");

    const classes = Object.keys(dataSchool);

    return (
        // <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center">
        <section className="text-slate-600 w-md ">
            <form method="get" className="w-full bg-white rounded-2xl shadow-lg py-5 px-4">
                <Header titulo={"Plataforma de Votação"} icone={<FaGraduationCap className="animate-bounce duration-300 ease-in-out" />} />
                <h2 className="text-blue-500 font-black text-2xl text-center">
                    Escolar
                </h2>
                <p className="text-sm text-gray-500 text-center">
                    Selecionar seu curso e sua classe para continuar.
                </p>

                {/* ========= SELECT DE CLASSE ========== */}
                <div className="flex flex-col mt-4">
                    <label htmlFor="curso" className="text-sm text-gray-500 font-medium flex items-center gap-1">
                        <FaGraduationCap className="text-blue-400" />
                        Classe
                    </label>
                    <select
                        name="curso"
                        id="curso"
                        value={classe}
                        onChange={(e) => { setClasse(e.target.value); setCurso("") }}
                        className="appearance-none p-2 rounded-xl border border-dashed border-gray-400 focus:border-blue-500 outline-none cursor-pointer">
                        <option value="" selected disabled>Selecione...</option>
                        {
                            classes.map((classe) => (
                                <option key={classe} value={classe}>
                                    {classe}
                                </option>
                            ))
                        }
                    </select>
                    {/* {classe} */}
                </div>
                {/* ========== SELECT DE CURSO =========== */}
                <div className="flex flex-col mt-4">
                    <label htmlFor="curso" className="text-sm text-gray-500 font-medium flex items-center gap-1">
                        <FaDesktop className="text-green-400" />
                        Curso
                    </label>
                    <select
                        name="curso"
                        id="curso"
                        value={curso}
                        disabled={!classe}
                        onChange={(e) => setCurso(e.target.value)}
                        className={`${classe ? 'cursor-pointer' : 'cursor-not-allowed'} appearance-none p-2 rounded-xl border border-dashed border-gray-400 focus:border-blue-500 outline-none`}>
                        <option value="" selected disabled>Selecione...</option>
                        {classe && dataSchool[classe].map((curso) => (
                            <option key={curso} value={curso}>
                                {curso}
                            </option>
                        ))}
                    </select>
                </div>

                <Botao 
                type={curso ? 'submit' : 'button'} 
                text={"Entrar"} 
                disabled={!curso ?? 'disabled'}
                variant={curso ? 'primary' : 'danger'} />
            </form>

            <article className="mt-4">
                <Footer texto={"Sistema de votação seguro e transparente."}/>
                <div className="flex items-center gap-2 text-xs text-gray-400 justify-center">
                    <p className="flex items-center"><FaCertificate /> Seguro</p>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                    <p className="flex items-center"><FaCheckSquare /> Anônimo</p>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                    <p className="flex items-center"><FaUserCheck /> Democratico</p>
                </div>
            </article>
        </section>
        // </div>
    )
}