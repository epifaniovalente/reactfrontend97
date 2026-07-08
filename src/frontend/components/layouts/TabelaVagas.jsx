const vagasMock = ['Engenheiro de Software PHP', 'Desenvolvedor React Pleno', 'Designer de Interfaces'];

const TabelaVagas = ({ termoFiltro }) => {

    const resultado = vagasMock.filter((vaga) => vaga.toLowerCase().includes(termoFiltro.toLowerCase()))

    return (
        <ul className="space-y-3">
            {
                resultado.length === 0 && <li className="text-red-500 italic">
                    Nenhuma vaga encontrada!
                </li>
            }

            {
                resultado.map((vaga, index) => (
                    <li key={index} className="bg-blue-50 text-blue-800 p-3 rounded-lg font-medium shadow-sm">
                        {vaga}
                    </li>
                ))
            }
        </ul>
    )
}

export default TabelaVagas