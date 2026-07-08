import { useForm } from "react-hook-form"

export const FormularioCV = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const submeterDados = async (dados) => {
        const formDados = new FormData();
        formDados.append('nome', dados.nome)
        formDados.append('cv', dados.cv[0]) // primeiro ficheiro selecionado

        try {
            const resposta = await fetch('https://weur.com', {
                method: 'POST',
                body: formDados
            });

            if (resposta.ok) alert("Curriculo enviado")
        } catch (error) {
            console.error("Erro ao enviar CV")
        }
    }

    return (
        <form
            onSubmit={handleSubmit(submeterDados)}
            action="" className="p-6 bg-white border rounded-xl">
            <div className="mb-4">
                <label htmlFor="nome" className="block text-sm font-bold">
                    Nome Completo
                </label>
                <input type="text"
                    name="nome"
                    id="nome"
                    className="w-ful"
                    {...register("nome", { required: "cacmpo obrigadorio" })}

                />
                {errors.nome && <p className="text-red-500 text-xs">{errors.nome.message}</p>}
            </div>
            <div>
                <label htmlFor="cv">Upload do CV(PDF)</label>
                <input type="file"
                    name="cv"
                    id="cv"
                    {...register("cv", { required: "Anexe o seu documento" })}
                />
                {errors.cv && <p className="text-red-500 text-xs">{errors.cv.message}</p>}
            </div>

            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded font-bold">
                Submeter
            </button>
        </form>
    )
}