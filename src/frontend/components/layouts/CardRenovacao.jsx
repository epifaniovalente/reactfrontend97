const CardRenovacao = ({ pedido }) => {

    let status = '';
    const obterEstiloStatus = (status) => {
        if (status === 'aprovado') return 'bg-green-100 text-green-800';
        if (status === 'rejeitado') return 'bg-red-100 text-red-800';
        return 'bg-amber-100 text-amber-800'
    }

    return (
        <section className="bg-white w-md border-l-4 rounded-r-xl shadow-sm p-5 border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all hover:shadow-md">

            <article className="">
                <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-gray-900">
                        {pedido.cidadao}
                    </h3>
                    {
                        pedido.urgente && (
                            <span className="bg-red-600 text-white text-[10px] uppercase px-2 py-0.5 rounded font-extrabold animate-pulse">
                                Urgente
                            </span>
                        )}
                </div>

                <p className="text-sm font-mono text-gray-500">
                    Doc. nº: {pedido.numBI}
                </p>
                <span className="text-xs text-gray-400">
                    Submetido em: {pedido.dataSubmissao}
                </span>
            </article>
            <article className="flex flex-col items-center gap-3 w-full md:w-auto justify-between md:justify-end">

                <span className={`text-xs px-3 py-1 rounded-full font-semibold capitalize ${obterEstiloStatus(pedido.status)}`}>
                    {pedido.status}
                </span>

                {/* Linha 39: Botão genérico de inspeção de processo */}
                <button className="text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-medium transition-colors">
                    Analisar Processo
                </button>
            </article>

        </section>
    )
}

export default CardRenovacao;