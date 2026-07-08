import { mockRenovacoes } from "../mocks/DadosRenovacoes";
import CardRenovacao from "./layouts/CardRenovacao";

export default function Aula_09() {
    // CONFIGURAÇÃO DOS DADOS (Simulação de Regra de Negócio) 
    // Linha 9: Filtramos apenas os pedidos que são URGENTES usando o método .filter

    const pedidosUrgentes = mockRenovacoes.filter(pedido => pedido.urgente === true);

    // Linha 12: Criamos uma ordenação cronológica imutável. Primeiro fazemos cópia com Spread [...], depois aplicamos o .sort()
    // Comparamos as strings de datas diretamente para colocar os mais recentes no topo. 
    const pedidosOrdenados = [...pedidosUrgentes].sort((a, b) => {
        return new Date(b.dataSubmissao) - new Date(a.dataSubmissao);
    });


    return (
        <section>
            {/* Cabeçalho do Painel */}
            <div className="border-b border-gray-200 pb-5 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-900">
                        Fila de Trabalho: Identificação Nacional
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Triagem automática de solicitações críticas de renovação de BI.
                    </p>
                </div>
                {/* Contador Dinâmico baseado no tamanho da matriz filtrada */}
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-xl text-sm font-bold"> 
                    Alertas Críticos: {pedidosOrdenados.length}
                </div>
            </div>

            {/* SECÇÃO DE RENDERIZAÇÃO DINÂMICA */}
            <div className="flex flex-col gap-4">
                {/* Linha 34: Verificação de Segurança (Renderização Condicional por Alternativa Ternária). Se a lista estiver vazia, exibe um ecrã vazio amigável. Senão, faz o map. */}
                {pedidosOrdenados.length === 0 ? (<div className="bg-white p-8 rounded-xl text-center border border-dashed border-gray-300"> <p className="text-gray-500 font-medium">Excelente! Não existem pedidos urgentes pendentes na fila.</p> </div>) : (
                    // Linha 41: Execução do loop transformador map. 
                    // Para cada 'item' contido em 'pedidosOrdenados', geramos um componente CardRenovacao.
                    pedidosOrdenados.map((item) => {
                        return (
                            // Linha 45: OBRIGATÓRIO! Passamos a prop 'key' no elemento raiz do loop usando o ID exclusivo da base de dados. 
                            <CardRenovacao key={item.id} pedido={item} />);
                    }))}
            </div>
        </section>
    )
}