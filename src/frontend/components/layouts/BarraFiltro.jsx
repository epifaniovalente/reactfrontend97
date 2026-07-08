const BarraFiltro = ({ mudadrFiltro }) => {
    return (
        <div>
            <label htmlFor="filtro" className="text-sm font-semibold text-slate-600 block mb-2">
                Filtrar por Cargo
            </label>
            <input type="text"
                name="filtro"
                id="filtro"
                onChange={(e) => mudadrFiltro(e.target.value)}
                placeholder="Desenvolder Angular..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
        </div>

    )
}

export default BarraFiltro