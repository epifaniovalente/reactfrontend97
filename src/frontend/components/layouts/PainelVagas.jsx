import { useFetch2 } from "../../hooks/useFetch2";
import { useFetch } from './../../hooks/useFetch';


const PainelVagas = () => {
    const { dados: vagas, carregando, erro} = useFetch('https://si.com');

    if (carregando) {
        return (
            <div className="text-blue-600 font-bold animate-pulse">
                A carregar vagas do servidor...
            </div>
        )
    }

    if (erro) {
        return (
            <p className="p-4 bg-red-50 text-red-600 rounded-md ">
                Erro: {erro}
            </p>
        )
    }

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {
                vagas && vagas.map((vaga) => (
                    <div key={vaga.id} className="p-5 bg-white border border-gray-200 rounded-xl">
                        <h3 className="font-bold text-lg text-slate-800">{vaga.titulo}</h3>
                        <p className="text-slate-500">{vaga.empresa}</p>
                    </div>
                ))
            }
        </section>
    )
};
export default PainelVagas; 