const Alerta = ({ tipo, mensagem = "Operação realizada com sucesso" }) => {

    return (
        <div className={`w-fit p-2 font-semibold ${tipo === 'sucesso' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'} rounded text-sm text-center m-auto`}>
            {tipo == "sucesso" ? mensagem : 'Houve algum erro na operação'}
        </div>
    )
}

export default Alerta;