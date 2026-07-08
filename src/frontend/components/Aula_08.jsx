const Aula_08 = ({dados})=>{
    return(
        <section className="bg-white rounded-xl shadow-md p-6 max-w-md border- border-gray-100 ">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                    {dados.nomeCompleto}
                </h2>
                <span className={`px-3 py-1 rounded-full text-sx font-semibold ${dados.disponivelImediato ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {dados.disponivelImediato? 'Disponével':'Empregado'}
                </span>
            </div>

            <article className="mb-4">
                <p className="text-gray-600 font-medium">
                {dados.profissao}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                    {dados.salario.toLocaleString()}kz
                </p>
            </article>

            <article className="">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                    Stack tecnologica
                </h3>
                <div className="flex items-center flex-wrap gap-2">
                    <span className="text-sm bg-blue-50 text-blue-600 px-2 py-1 rounded">
                        {dados.tecnologias.join(' ')}
                    </span>
                </div>
            </article>

        </section>
    )
}

export default Aula_08;