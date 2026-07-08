import Contador from "./common/Contador";
import { Navbar } from "./layouts/Navbar";

export default function Aula_03() {
    return(
        <section>
            <Navbar titulo={"Aula 03 - Hook useState"}/>
            <Contador/>
        </section>
    )
}