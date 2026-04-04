export default function ProductCard({name,preco,categoria,stock}) {
    return(
        <section className="rounded-lg ring-1 ring-blue-400">
            <h1 className="text-blue-900 font-medium text-lg text-center">{name}</h1>
            <div className="text-slate-500">
                <p><span className="font-medium">Preço:</span>{preco}</p>
                <p><span className="font-medium">Categoria:</span>{categoria}</p>
                <p><span className="font-medium">Stock:</span>
                <span className={`${stock ? 'text-green-500 font-medium':'text-red-500 font-medium' }`}>{stock ? 'Disponível':'Indisponível'}</span></p>
            </div>
        </section>
    )
}