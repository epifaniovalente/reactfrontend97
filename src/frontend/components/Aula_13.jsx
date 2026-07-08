import { useEffect, useState } from "react";

const PainelAssincrono = () => {
    const [vagas, setVagas] = useState([]);
    const [carregando, setCarregando] = useState(true)
    const [segundosParaActualizar, setSegundosParaActualizar] = useState(10);

    // FUNÇÃO DE CONSUMO DE API
    const carregarDados = async () => {
        try {
            const resposta = await fetch('/vagas.json')
            const resultado = await resposta.json();
            setVagas(resultado);
        } catch (error) {
            console.log("Erro ao ler a API falsa,:", error);
        } finally {
            setCarregando(false)
        }
    }

    // Carregamento inicial (EXECUTAR A BUSCA NA API)
    useEffect(() => {
        carregarDados();
    }, [])

    // EFEITO 2 - tEMPORIZADOR DE ACTUALIZAÇÃO AUTOMATICA (setInterval)
    useEffect(() => {
        const cronometro = setInterval(() => {
            setSegundosParaActualizar((valorAnt) => {
                if (valorAnt === 1) {
                    // Se chegou a 1 deve re-consultar a API...
                    carregarDados();
                    return 10 // resetar a contagem
                }
                return valorAnt - 1
            })
        }, 1000);

        // FUNÇÃO DE LIMPEZA (CLEANUP) 
        return () => {
            clearInterval(cronometro)
        }
    }, [])

    if (carregando) {
        return <p>A carregar dados</p>
    }


    return (
        <section className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-md border  border-slate-100">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-800">Vagas Disponíveis</h2>
                <span className="text-xs font-semibold bg-blue-50 text-blue-600 px-3 py-1 rounded-full animate-pulse">
                    Sincronizando em: {segundosParaActualizar}s
                </span>
            </div>
            <div className="space-y-4">
                {vagas.map((vaga) => (
                    <div key={vaga.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200/60 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-slate-700">
                                {vaga.titulo}
                            </h3>
                            <p className="text-sm text-slate-500">
                                {vaga.empresa} • {vaga.salario}
                            </p>
                        </div>
                        <span className={`text-xs px-2.5 py-1 rounded-md font-bold ${vaga.status === 'Urgente' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                            }`}>
                            {vaga.status}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    )

}

const Aula_13 = () => {
    return (
        <section>
            <h2 className="text-lg font-semibold text-cyan-700 uppercase">
                Aula_13 - CAPITULO 8
            </h2>
            <PainelAssincrono />
        </section>
    )
}

export default Aula_13;