import { useState } from "react"

function Exercicio01() {

    const [produtos, setProdutos] = useState([
        { id: 1, nome: "Cabo UPT CAT5" },
        { id: 2, nome: "PlayStation 4" },
        { id: 3, nome: "Monitor LCD" }
    ])

    const [novoProduto, setNovoProduto] = useState('');

    function AddProduto() {
        if (novoProduto == '') return;

        const novaCadastro = {
            id: Math.random(),
            nome: novoProduto
        }

        setProdutos([...produtos, novaCadastro]);

        setNovoProduto('')
    }

    return (
        <section className="p-6 bg-white shadow-xl rounded-2xl max-w-md m-auto mt-4 border border-gray-100">

            <div className="flex gap-2">
                <input type="text"
                    value={novoProduto}
                    onChange={(e) => setNovoProduto(e.target.value)} />
                <button type="button" onClick={AddProduto}>
                    cadastrar Produto
                </button>
            </div>

            <ul>
                {produtos.map((produto) => (
                    <li key={produto.id}>
                        {produto.nome}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Exercicio01