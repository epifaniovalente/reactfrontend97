const CardVaga = ({ dados }) => {
    return (
        <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full">
            <div>
                {/* Cabeçalho da vaga */}
                <div className="flex justify-between items-start gap-2 mb-3">
                    <h3 className="text-lg font-bold text-gray-900 leading-snug">
                        {dados.tituloCargo}
                    </h3>
                    {/* Renderização condicional avançada baseada em valor numérico (Salário Premium) */}
                    {dados.salarioBase >= 700000 && (<span className="bg-blue-600 text-white text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-md shrink-0"> 🔥 Salário Premium </span>)}
                </div>
                {/* Informações da empresa */}
                <div className="flex items-center gap-1.5 text-sm text-gray-700 mb-2">
                    <span className="font-semibold">
                        {dados.empresa}</span>
                    <span className="text-blue-500" title="Empresa Verificada Institucionalmente">🛡️</span>
                </div>

                <p className="text-xs text-gray-400 flex items-center gap-1 mb-4">
                    📍 {dados.localizacao}
                </p>
            </div>

            {/* Rodapé do Cartão com Valor Salarial Formatado */}
            <div className="border-t border-gray-50 pt-4 mt-auto flex justify-between items-center">
                <div>
                    <span className="text-[11px] uppercase tracking-wider text-gray-400 block font-medium">
                        Remuneração Base
                    </span>
                    <span className="text-lg font-extrabold text-slate-800">
                        {dados.salarioBase.toLocaleString()} Kz
                    </span>
                </div>
                <button className="bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold px-4 py-2 rounded-xl transition-colors">
                    Candidatar-me
                </button>
            </div>

        </section>
    )
}

export default CardVaga