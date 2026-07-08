import { FaEye, FaEyeSlash, FaKey, FaMailBulk, FaUser, FaUserAlt } from "react-icons/fa";
import { motion, scale } from 'framer-motion';
import { FaUserCheck } from "react-icons/fa6";
import Input from "../common/Input";
import Label from "../common/Label";
import { useState } from "react";
import BotaoSubmit from "../common/BotaoSubmit";

export default function Login() {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [visivel, setVisivel] = useState(false)

    return (
        <section >
            <article className="text-center pt-4 px-4">
                <div className=" w-14 h-14 rounded-full bg-red-50 border-2 border-red-800 flex items-center justify-center mx-auto mb-4 text-xl text-red-800 animate-pulse ease-in-out duration-300">
                    <FaUserCheck className="animate-none" />
                </div>
                <h2 className="font-bold text-slate-950 mb-1.5 tracking-wider text-xl">
                    Bem-vindo de volta
                </h2>
                <p className="text-sm text-gray-500">
                    Acesse a sua conta para continuar
                </p>
                <div className="w-fit flex items-center gap-2 bg-amber-300/10 border border-amber-500/30 rounded-full py-1.5 px-3.5 text-xs font-semibold text-amber-800 mt-3 mx-auto mb-0 tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline animate-pulse transition-all duration-300 ease-in-out"></span>
                    + utilizadores activos
                </div>
            </article>
            <form action="" className="pt-7 px-8 pb-8">
                <article className="mb-3">
                    <Label htmlFor="email" texto="Email" color="text-gray-500" />
                    <div className="rounded-lg bg-gray-100 relative flex items-center overflow-hidden">
                        <FaMailBulk className="absolute left-3.5 pointer-events-none w-4 h-4 text-gray-400" />
                        <Input type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="seu@email.com"
                        />
                    </div>
                    <span className="text-xs text-red-600"></span>
                </article>

                <article className="mb-0">
                    <Label htmlFor="senha" texto="Palavra-passe" color="text-gray-500" />
                    <div className="rounded-lg bg-gray-100 relative flex items-center overflow-hidden">
                        <FaKey className="absolute left-3.5 pointer-events-none w-4 h-4 text-gray-400" />
                        <Input type={visivel ? 'text' : 'password'}
                            id="senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            placeholder="******"
                        />

                        <motion.button
                            whileHover={{ opacity: .7 }}
                            transition={{ duration: 0.3 }}
                            type="button" className="absolute right-3.5 w-4 h-4 text-gray-400 cursor-pointer z-10" onClick={(e) => setVisivel(!visivel)}>
                            <FaEyeSlash className={`${visivel ? 'hidden' : 'block'}`} />
                            <FaEye className={`${!visivel ? 'hidden' : 'block'}`} />
                        </motion.button>
                    </div>
                </article>
                <motion.button
                    whileHover={{ opacity: .7 }}
                    transition={{ duration: 0.3 }}
                    type="button"
                    className="w-full mb-3 text-sm font-medium text-red-700 text-right cursor-pointer">
                    Esqueceu a palavra-passe?
                </motion.button>

                <BotaoSubmit 
                type={(email && senha) ? 'submit' : 'button'} 
                texto="Entrar" 
                variant={'secondary'} 
                />

            </form>
        </section >
    )
}