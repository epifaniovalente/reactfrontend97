import { useState } from "react"
import { useAuth } from './../../hooks/Auth';
import { useNavigate } from "react-router-dom";

export const PaginaLogin = () => {

    const [email, setEmail] = useState();
    const { singIn } = useAuth();

    // instanciar o hook que derige a navegação
    const navegar = useNavigate();

    const lidarComSubmissao = async (e) => {
        e.preventDefault();

        const dadosServidor = { id: 1, nome: "Lucio", tipo: "candidato" }

        singIn(dadosServidor);//Guarda no estado global

        //REDIRECIONAMENTO AUTOMATICO - 
        navegar('/')
    }

    return (
        <section>
            
            <form method="get" onSubmit={lidarComSubmissao} className="p-6 bg-white rounded shadow-sm">
                <input type="email"
                    name="email"
                    id="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="seu@email.com" className="border p-2 rounded w-ful mb-4" />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                    entrar
                </button>
            </form>
            <p>
                
            </p>
        </section>
    )
}