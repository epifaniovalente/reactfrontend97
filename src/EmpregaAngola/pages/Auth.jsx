import { useState } from "react";
import Botao from "../common/BotaoSubmit";
import Login from "./Login";
// import { styles } from "../css/Auth.modules.css";
import { motion } from 'framer-motion';
import Navbar from "../components/Navbar";
import styles from "../css/Auth.module.css";
import Conta from "./Conta";


export default function Auth() {

    const [activo, setActivo] = useState(true)

    return (
        <section className="w-full min-h-screen bg-gray-50 relative">
            <div className={styles.bg_geo}></div>
            <Navbar />
            <div className="w-1.5 absolute top-0 bottom-0 left-0 bg-linear-to-b from-amber-600 to-red-600"></div>

            {/* ========= PAGINA PRINCIPAL ========= */}
            <main className="relative z-10 min-h-[100vh -70px] flex items-center justify-center py-9 px-5">
                {/* ========= AUTH CONTAINER ========= */}
                <section className="w-sm sm:w-md bg-white shadow-md rounded-2xl overflow-hidden">
                    <article className=" rounded-xl bg-gray-100 p-1 mt-4 mx-4 gap-1 grid grid-cols-2">
                        <Botao
                            type={'button'}
                            texto={"Iniciar Sessão"}
                            onClick={(e) => setActivo(true)}
                            variant={activo ? 'primary' : 'inativo'} />
                        {/* ======= BOTAO CRIAR CONTA ======= */}
                        <Botao
                            type={'button'}
                            texto={"Criar Conta"}
                            onClick={(e) => setActivo(false)}
                            variant={!activo ? 'primary' : 'inativo'} />
                    </article>

                    <section
                        className={`${activo ? 'translate-x-0 block' : 'translate-x-full hidden'} `}>
                        <Login />
                        <Conta/>
                    </section>


                </section>
            </main>
        </section>
    )
}