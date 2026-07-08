import { useState } from "react"


export default function Validacao() {

    const [nome, setNome] = useState();
    const [apelido, setApelido] = useState();
    const [erros, setErros] = useState({});


    const validar = (e) => {
        e.preventDefault();
        let infoErro = {};

        if (nome.length < 8) {
            infoErro.nome = "O nome deve conter pelo menos 8 caracteres.";
        }

        if (!apelido) {
            infoErro.apelido = "Insira seu sobre nome."
        }

        setErros(infoErro)

        if (Object.keys(infoErro).length === 0) {
            setNome('')
            setApelido('')
            alert("Dados Enviado com sucesso!");
        }
    }

    return (
        <section>
            <form action="" onSubmit={validar} className="p-6 max-w-sm mx-auto space-y-4 bg-white shadow-lg rounded-xl">
                <div>
                    <label htmlFor="nome" className="block text-sm font-medium">
                        Nome Completo
                    </label>
                    <input type="text"
                        name=""
                        id=""
                        value={nome}
                        onChange={(e)=>setNome(e.target.value)}
                        className={`w-full p-2 border rounded-md outline-none transition-colors ${erros.nome ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500'}`} />
                    {erros.nome && <span className="text-red-500 text-xs">{erros.nome}</span>}
                </div>

                <div>
                    <label htmlFor="apelido" className="block text-sm font-medium">
                        Apelido
                    </label>
                    <input type="text" 
                    name="apelido" 
                    id="apellido"
                    value={apelido}
                    onChange={(e)=>setApelido(e.target.value)}
                        className={`w-full p-2 border rounded-md outline-none transition-colors ${erros.apelido ? 'border-red-500 bg-red-50':'border-gray-300'}`}
                     />
                     {erros.apelido && <span className="text-red-500 text-xs">{erros.apelido}</span>}
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all">
                    Enviar Cadastro
                    </button>
            </form>
            <p>
                {/* {(nome && apelido) && `Ola!${nome}` } */}
            </p>
        </section>
    )
}