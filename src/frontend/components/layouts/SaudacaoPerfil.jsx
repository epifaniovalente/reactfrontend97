import { useContext, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { useAuth } from "../../hooks/Auth";
import { LogOut } from "../../hooks/LogOut";


const SaudacaoPerfil = () => {

    const { texto, user } = useContext(AuthContext)

    const { singIn } = useAuth();
    const { singOut } = LogOut();

    const submit = () => {
        singIn()
    }
    const sair = () => {
        singOut()
    }
    return (
        <section className="p-3">
            
            <div className="text-gray-500">Por favor, inicie sessão no portal, {user.nome} .</div>
            <button type="button"
                onClick={submit}
                className="mt-1 px-4 py-2 bg-cyan-50 text-cyan-600 font-bold rounded-lg hover:bg-cyan-100 transition-colors"
            >
                iniciar perfil
            </button>
            <button type="button"
                onClick={sair}
                className="mt-1 px-4 py-2 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 transition-colors"
            >
                Encerrar perfil
            </button>
        </section>
    );

    // return (
    //     <section className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
    //         <div>
    //             <h2 className="text-2xl font-black text-slate-800">
    //                 Bem-vindo de volta, {usuario.nome}
    //             </h2>
    //             <p className="text-blue-600 font-medium text-sm">
    //                 Perfil: {usuario.tipo}
    //             </p>
    //         </div>

    //         <button type="button"
    //             onClick={fazerLogout}
    //             className="px-4 py-2 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 transition-colors"
    //         >
    //             Encerrar o perfil
    //         </button>
    //     </section>
    // )
}

export default SaudacaoPerfil