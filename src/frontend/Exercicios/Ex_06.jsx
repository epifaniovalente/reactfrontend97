import CardVaga from "../components/layouts/CardVaga"
import { mockVagasTI } from "../mocks/mockVagas"

export default function Ex_06() {
    const vagasVerificadas = mockVagasTI.filter(verificada => verificada.empresaVerificada === true)
    // const vagaNaoVerificada = mockVagasTI.find(NaoVerificada => NaoVerificada.)
    return (
        <section>
            <div className="max-w-6xl mx-auto">
                <div className="mb-10 text-center md:text-left">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                        Oportunidades Disponíveis
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">
                        Mostrando {vagasVerificadas.length} vagas de engenharia validadas pela equipa EmpregaAngola.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {vagasVerificadas.map((vaga) => {
                        return (
                            <CardVaga key={vaga.id} dados={vaga} />
                        )
                    })}
                </div>
            </div>


        </section>
    )
}