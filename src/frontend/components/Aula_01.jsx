import { Navbar } from "./layouts/Navbar";

export function Aula_01() {
    return (
        <section>
            <Navbar titulo={"Aula 01"}/>

            <main className="p-8">
                <h2 className="text-2xl font-semibold text-gray-700">
                    Welcome to React Course! with PinGadas Developer.
                </h2>
                <p className="mt-2 text-gray-500">
                    Este é o conteúdo principal da página.
                </p>
            </main>
        </section>
    )
}