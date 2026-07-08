import { useEffect, useState } from "react"

export default function ListaCandidatosBD() {

    const [candidatos, setCandidatos] = useState([]);

    const [estaCarregar, setEstaCarregar] = useState(true);

    const [erros, setErros] = useState(null)

    useEffect(() => {

        const conectarServidor = async () => {
            try {
                // Simulamos o atraso da rede de internet e o pedido ao Backend PHP 
                // Na vida real usaríamos: 
                // const resposta = await fetch('https://empregaangola.ao/api/candidatos.php'); 
                const simulaAtraso = new Promise((resolve) => setTimeout(resolve, 2000));
                await simulaAtraso; // Espera 2 segundos reais

                const dadosSimulados = [
                    { id: 1, nome: "Afonso Miguel", tech: "PHP e MySQLi" },
                    { id: 2, nome: "Beatriz Cassoma", tech: "React e Tailwind" }
                ]
                setCandidatos(dadosSimulados)
            } catch (error) {
                setErros("Falha na sincronização com o servidor...")
            } finally {
                setEstaCarregar(false)
            }
        }

        conectarServidor();

    }, [])

    if (estaCarregar) {
        return (
            <div className="p-10 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8  border-t-2 border-blue-600"></div>
                <span className="ml-3 text-slate-500 font-medium">
                    A sincronizar com servidor ...
                </span>
            </div>
        )
    }
    if (erros) {
        return (
            <div className="p-6 bg-red-50 border border-red-200 text-red-600 rounded-xl m-6 font-bold">
                ⚠ Erro: {erro}
            </div>
        )
    }

    return (
        <div className="m-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4">
                Candidatos importados pela sincronização em tempo real
            </h2>
            <ul className="divide-y divide-slate-100">
                {
                    candidatos.map((cand) => (
                        <li key={cand.id} className="py-3 flex justify-between items-center hover:bg-slate-50 px-2 transition-colors rounded">
                            <span className="font-semibold text-slate-700">{cand.nome}</span>
                            <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded font-bold">
                                {cand.tech}
                            </span>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}