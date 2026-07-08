const CartaoComputador = ({infoDados})=>{
    return(
        <section className="max-w-sm m-auto rounded shadow-md bg-slate-400 p-1.5">
            <div className="flex justify-between border-b border-slate-300 mb-2">
                <p className="text-lg font-semibold text-white">
                    {infoDados.marca}
                </p>
                <span className="text-amber-800 text-xs rounded-full bg-amber-100">
                    {infoDados.id}
                </span>
            </div>

            <p className="text-gray-300">
                Processador:
                {infoDados.processador}
            </p>
            <p className="w-fit text-green-700 bg-green-300 rounded-full p-2 mt-1">
                {infoDados.preco.toLocaleString()} Akz
            </p>
        </section>
    )
}

export default CartaoComputador;