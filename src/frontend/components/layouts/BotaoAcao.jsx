const BotaoAcao = ({texto="Guardar", acao})=>{
    return(
        <button type="button" onClick={acao} className="bg-blue-400 text-blue-900 p-2 rounded shadow-md cursor-pointer m-auto">
            {texto}
        </button>
    )
}

export default BotaoAcao