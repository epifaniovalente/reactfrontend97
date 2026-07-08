import { FaCheckSquare, FaHeart, FaShare } from "react-icons/fa";

const PostSocial = ({post}) => {
    return (
        <article className="bg-white border border-gray-200 p-5 rounded-2xl shadow-sm max-w-lg mx-auto mt-10 hover:bg-gray-50 transition-colors">

            {/* Zona Superior: Cabeçalho com informações do Autor */}
            <div className="flex items-center space-x-3 mb-3">
                {/* Avatar simulado por uma Div arredondada */}
                <div className="w-12 h-12 rounded-full bg-linear-to-r from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-inner"> {/* Pegamos a primeira letra do autor para servir de Avatar */} {post.autor.charAt(0)}
                </div>
            </div>

            <div className="flex flex-col">
                <div className="flex items-center"> {/* Nome do Autor */}
                    <span className="font-bold text-gray-900 mr-1">
                        {post.autor}
                    </span> {/* Renderização condicional: Renderiza o selo se contaVerificada for verdadeira */}
                    {post.contaVerificada && (<span className="text-blue-500" title="Conta Verificada"><FaCheckSquare/></span>)}

                </div>
                {/* Handle (nome de utilizador) com texto mais claro e pequeno */}
                <span className="text-sm text-gray-500">{post.handle}</span>
            </div >

            {/* Zona Central: O Conteúdo da Publicação */}
            <div className="mb-4">
                <p className="text-gray-800 text-base leading-relaxed whitespace-pre-line">
                    {post.conteudo}
                </p>
            </div>

            {/* Zona Inferior: Métricas de Interação */}
            <div className="flex space-x-8 text-gray-500 text-sm font-medium border-t border-gray-100 pt-3">
                {/* Usamos toLocaleString() para garantir que números grandes fiquem formatados (ex: 1.450 em vez de 1450) */}
                <div className="flex items-center hover:text-red-500 cursor-pointer transition-colors">
                    <span className="mr-2"><FaHeart className="text-red-500"/></span>
                    {post.likes.toLocaleString()} Gostos
                </div>
                <div className="flex items-center hover:text-green-500 cursor-pointer transition-colors">
                    <span className="mr-2"><FaShare className="text-blue-500"/> </span>
                    {post.partilhas.toLocaleString()} Partilhas
                </div>
            </div>
        </article>
    )
}

export default PostSocial;