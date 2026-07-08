import { useEffect, useState } from "react";
import { Navbar } from "./layouts/Navbar";
import { data } from "react-router-dom";

export default function Aula_05() {

    const [user, setUser] = useState(null)
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        fetch('https://api.github.com/users/epifaniovalente')
            .then(response => response.json())
            .then(data => {
                setUser(data);
                setCarregando(false);
            })
            .catch(error => console.error("Erro ao buscar dados de usuário.", error));
    }, [])

    if (carregando) return <div className="text-center p-10">Carregando perfil...</div>

    return (
        <section>
            <Navbar titulo={"Aula 5 - useEffect(API)"} />

            <article className="max-w-sm mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 mt-10">
                <div className="h-24 bg-linear-to-r from-blue-500 to-purple-600"></div>
                <div className="flex justify-center -mt-12">
                    <img src={user.avatar_url} alt={user.name} className="h-24 w-24 rounded-full border-4 border-white object-cover" />
                </div>

                <section className="p-6 text-center">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {user.name || user.login}
                    </h2>
                    <p className="p-6 text-center">
                        {user.bio}
                    </p>

                    <div className="flex justify-around mt-6 pb-4">
                        <div className="text-center">
                            <span className="block font-bold text-gray-800">{user.followers}</span>
                            <span className="text-xs text-gray-400 uppercase">seguidores</span>
                        </div>

                        <div className="text-center">
                            <span className="block font-bold text-gray-800">
                                {user.public_repos}
                            </span>
                            <span className="text-xs text-gray-400 uppercase">
                                Repositórios
                            </span>
                        </div>
                    </div>
                </section>
                <a href={user.html_url} target="_blank" className="mt-4 block w-full bg-slate-800 text-white py-2 rounded-xl font-semibold hover:bg-slate-900 transition">
                    ver perfil completo
                </a>
            </article>
        </section>
    )
}