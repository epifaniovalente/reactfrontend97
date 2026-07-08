import Botao from "./layouts/Botao";
import { Navbar } from "./layouts/Navbar";

export default function Aula_02() {
    return (
        <section>
            
            <Navbar titulo={"Aula 02 - Props"} />

            <div className="flex gap-2 p-4">
                <Botao texto={"Enviar"} color={"bg-blue-600"} />
                <Botao texto={"Limpar dados"} color={"bg-red-600"} />
                <Botao texto={"Salvar"} color={"bg-green-600"} />
            </div>

        </section>
    )
}